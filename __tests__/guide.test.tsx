import React from 'react';
import { Text } from 'react-native';
import ReactTestRenderer from 'react-test-renderer';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import * as fs from '@dr.pogodin/react-native-fs';
import Sound from 'react-native-sound';
import {
  GuideCategoryId,
  GuideContent,
  RECITATIONS,
  RecitationId,
  getGuide,
} from '../src/guide';
import { GuideScreen } from '../src/screens';
import {
  ALL_AUDIO_URLS,
  downloadAllAudio,
  getDownloadState,
  getPlayerState,
  localPathOf,
  playRecitation,
  stopPlayback,
} from '../src/services/guideAudio';
import { SettingsProvider } from '../src/settings';

jest.mock(
  'react-native-safe-area-context',
  () => require('react-native-safe-area-context/jest/mock').default,
);

const TOPIC_CATEGORIES: GuideCategoryId[] = [
  'purification',
  'knowledge',
  'howTo',
  'special',
];
const RECITATION_IDS = Object.keys(RECITATIONS) as RecitationId[];
const GUIDES: [string, GuideContent][] = [
  ['tr', getGuide('tr')],
  ['en', getGuide('en')],
];

/** Konularda geçen tüm sure/dua kimlikleri */
const referencedRecitations = (guide: GuideContent) =>
  guide.topics.flatMap(topic =>
    topic.blocks.flatMap(block =>
      block.type === 'recitation'
        ? [block.id]
        : block.type === 'steps'
        ? block.items.flatMap(step => step.recitations ?? [])
        : [],
    ),
  );

const flush = () => new Promise<void>(resolve => setTimeout(resolve, 5));

describe('guide content', () => {
  test('Turkish and English cover the same topics in the same order', () => {
    const [tr, en] = GUIDES.map(([, guide]) =>
      guide.topics.map(topic => `${topic.category}/${topic.id}`),
    );
    expect(en).toEqual(tr);
    expect(new Set(tr).size).toBe(tr.length);
    expect(tr.length).toBeGreaterThanOrEqual(20);
  });

  test.each(GUIDES)('%s: every section and topic has text', (_, guide) => {
    for (const category of TOPIC_CATEGORIES) {
      expect(guide.categories[category].title).toBeTruthy();
      expect(
        guide.topics.filter(topic => topic.category === category).length,
      ).toBeGreaterThan(0);
    }
    expect(guide.categories.surahs.title).toBeTruthy();
    expect(guide.categories.duas.title).toBeTruthy();
    for (const topic of guide.topics) {
      expect(topic.title).toBeTruthy();
      expect(topic.summary).toBeTruthy();
      expect(topic.blocks.length).toBeGreaterThan(0);
    }
  });

  test.each(GUIDES)(
    '%s: every recitation has a title, reading and meaning',
    (_, guide) => {
      expect(Object.keys(guide.recitations).sort()).toEqual(
        [...RECITATION_IDS].sort(),
      );
      for (const id of RECITATION_IDS) {
        const text = guide.recitations[id];
        expect(text.title).toBeTruthy();
        expect(text.reading).toBeTruthy();
        expect(text.meaning).toBeTruthy();
      }
    },
  );

  test.each(GUIDES)(
    '%s: lists and topics only refer to known recitations',
    (_, guide) => {
      const all = [
        ...guide.surahOrder,
        ...guide.duaOrder,
        ...referencedRecitations(guide),
      ];
      for (const id of all) {
        expect(RECITATION_IDS).toContain(id);
      }
      // Her sure ve dua listelerden birinde görünür
      expect([...guide.surahOrder, ...guide.duaOrder].sort()).toEqual(
        [...RECITATION_IDS].sort(),
      );
    },
  );

  test.each(GUIDES)('%s: Shafii differences are pointed out', (_, guide) => {
    const shafii = guide.topics.filter(topic =>
      topic.blocks.some(
        block => block.type === 'note' && block.tone === 'shafii',
      ),
    );
    expect(shafii.length).toBeGreaterThanOrEqual(8);
  });

  test('Arabic text and audio of the recitations', () => {
    for (const id of RECITATION_IDS) {
      const recitation = RECITATIONS[id];
      expect(recitation.arabic.join('')).toMatch(/[؀-ۿ]/);
      // Kaynaktaki işaretler ((…)) ve notlar temizlenmiş olmalı
      expect(recitation.arabic.join('')).not.toMatch(/[()[\]]|ثلاث/);
      for (const url of recitation.audio) {
        expect(url).toMatch(
          /^https:\/\/(everyayah\.com\/data\/Alafasy_128kbps|www\.hisnmuslim\.com\/audio\/ar)\/\w+\.mp3$/,
        );
      }
    }
    // Sure kayıtları: besmele + ayet ayet
    expect(RECITATIONS.ihlas.arabic).toHaveLength(4);
    expect(RECITATIONS.ihlas.audio).toEqual([
      'https://everyayah.com/data/Alafasy_128kbps/bismillah.mp3',
      'https://everyayah.com/data/Alafasy_128kbps/112001.mp3',
      'https://everyayah.com/data/Alafasy_128kbps/112002.mp3',
      'https://everyayah.com/data/Alafasy_128kbps/112003.mp3',
      'https://everyayah.com/data/Alafasy_128kbps/112004.mp3',
    ]);
    expect(RECITATIONS.fatiha.audio).toHaveLength(7);
    // Kaydı olmayanlar
    for (const id of ['tekbir', 'selam', 'kunut1', 'kunut2'] as const) {
      expect(RECITATIONS[id].audio).toEqual([]);
    }
  });
});

describe('guide audio', () => {
  afterEach(() => {
    stopPlayback();
    jest.clearAllMocks();
    (Sound as unknown as { instances: unknown[] }).instances.length = 0;
  });

  test('downloads every recording once into the app folder', async () => {
    await downloadAllAudio();
    expect(fs.downloadFile).toHaveBeenCalledTimes(ALL_AUDIO_URLS.length);
    expect(getDownloadState()).toEqual({
      status: 'done',
      done: ALL_AUDIO_URLS.length,
      total: ALL_AUDIO_URLS.length,
    });
    const url = ALL_AUDIO_URLS[0];
    expect(fs.downloadFile).toHaveBeenCalledWith({
      fromUrl: url,
      toFile: `${localPathOf(url)}.part`,
    });
    expect(fs.moveFile).toHaveBeenCalledWith(
      `${localPathOf(url)}.part`,
      localPathOf(url),
    );
    expect(localPathOf(url).startsWith('/docs/guide-audio/')).toBe(true);
  });

  test('plays a downloaded surah from the phone, ayah by ayah', async () => {
    (fs.exists as jest.Mock).mockResolvedValue(true);
    const done = playRecitation('ihlas');
    expect(getPlayerState()).toEqual({ id: 'ihlas', status: 'loading' });
    await done;
    expect(fs.downloadFile).not.toHaveBeenCalled();
    const played = (
      Sound as unknown as { instances: { path: string }[] }
    ).instances.map(sound => sound.path);
    expect(played).toEqual(RECITATIONS.ihlas.audio.map(localPathOf));
    expect(getPlayerState()).toEqual({ id: null, status: 'idle' });
    (fs.exists as jest.Mock).mockResolvedValue(false);
  });

  test('a failed download shows an error and leaves no partial file', async () => {
    (fs.downloadFile as jest.Mock).mockReturnValueOnce({
      jobId: 2,
      promise: Promise.resolve({ jobId: 2, statusCode: 404, bytesWritten: 0 }),
    });
    await playRecitation('subhaneke');
    expect(getPlayerState()).toEqual({ id: 'subhaneke', status: 'error' });
    expect(fs.unlink).toHaveBeenCalledWith(
      `${localPathOf(RECITATIONS.subhaneke.audio[0])}.part`,
    );
  });

  test('stopping cancels the rest of the recording', async () => {
    const done = playRecitation('fatiha');
    await flush();
    stopPlayback();
    await done;
    await flush();
    expect(getPlayerState()).toEqual({ id: null, status: 'idle' });
    expect(
      (Sound as unknown as { instances: unknown[] }).instances.length,
    ).toBeLessThan(RECITATIONS.fatiha.audio.length);
  });
});

describe('guide screen', () => {
  jest.setTimeout(30000);
  const textOf = (tree: ReactTestRenderer.ReactTestRenderer) =>
    tree.root
      .findAllByType(Text)
      .map(node => [node.props.children].flat().join(''))
      .join('\n');

  const pressText = async (
    tree: ReactTestRenderer.ReactTestRenderer,
    label: string,
  ) => {
    // Metni bul, üstündeki ilk dokunulabilir öğeye çık
    const text = tree.root
      .findAllByType(Text)
      .find(node => [node.props.children].flat().join('') === label);
    let target = text?.parent ?? null;
    while (target && typeof target.props.onPress !== 'function') {
      target = target.parent;
    }
    if (!target) {
      throw new Error(`no button: ${label}`);
    }
    await ReactTestRenderer.act(async () => {
      target.props.onPress();
    });
  };

  test('browses from a section to a topic and a recitation', async () => {
    const guide = getGuide('tr');
    const wudu = guide.topics.find(topic => topic.id === 'wudu')!;
    let tree!: ReactTestRenderer.ReactTestRenderer;
    await ReactTestRenderer.act(async () => {
      tree = ReactTestRenderer.create(
        <SafeAreaProvider>
          <SettingsProvider>
            <GuideScreen visible onClose={jest.fn()} />
          </SettingsProvider>
        </SafeAreaProvider>,
      );
    });
    expect(textOf(tree)).toContain('Namaz Rehberi');
    expect(textOf(tree)).toContain(guide.categories.purification.title);
    expect(textOf(tree)).toContain(guide.categories.surahs.title);

    await pressText(tree, guide.categories.purification.title);
    await pressText(tree, wudu.title);
    expect(textOf(tree)).toContain(wudu.summary);

    // Geri: konudan bölüme, bölümden ana sayfaya
    const back = () =>
      ReactTestRenderer.act(async () => {
        tree.root
          .find(node => node.props.accessibilityLabel === 'Geri')
          .props.onPress();
      });
    await back();
    await back();
    await pressText(tree, guide.categories.duas.title);
    await pressText(tree, guide.recitations.wuduShahada.title);
    expect(textOf(tree)).toContain(guide.recitations.wuduShahada.reading);
    expect(textOf(tree)).toContain(guide.recitations.wuduShahada.meaning);

    await ReactTestRenderer.act(async () => {
      tree.unmount();
    });
  });
});
