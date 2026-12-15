import React from 'react';
import { Text, TextInput } from 'react-native';
import ReactTestRenderer from 'react-test-renderer';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import {
  FlowStep,
  Gender,
  POSTURE_IDS,
  POSTURE_TEXT,
  PRAYER_IDS,
  PRAYER_PARTS,
  buildPartFlow,
  getPrayerText,
  postureShapes,
  totalRakats,
} from '../src/guide';
import { setGuideGender } from '../src/hooks/useGuideGender';
import { GuideScreen } from '../src/screens';
import { SettingsProvider } from '../src/settings';

jest.mock(
  'react-native-safe-area-context',
  () => require('react-native-safe-area-context/jest/mock').default,
);

const GENDERS: Gender[] = ['male', 'female'];
const TR = getPrayerText('tr');
const EN = getPrayerText('en');

const keys = (steps: FlowStep[]) => steps.map(step => step.key);
const recitationOf = (steps: FlowStep[], key: FlowStep['key']) =>
  steps.find(step => step.key === key)?.recitations;

describe('five daily prayers', () => {
  test('rak’ah counts follow the Hanafi school', () => {
    expect(PRAYER_IDS.map(totalRakats)).toEqual([4, 10, 8, 5, 13]);
    expect(PRAYER_PARTS.isha.map(part => part.kind)).toEqual([
      'sunnahGhayr',
      'fard',
      'sunnahMuakkad',
      'witr',
    ]);
  });

  test('every part is built rak’ah by rak’ah with the right recitations', () => {
    for (const prayer of PRAYER_IDS) {
      for (const part of PRAYER_PARTS[prayer]) {
        const flow = buildPartFlow(prayer, part, 'male', TR.stepText);
        expect(flow).toHaveLength(part.rakats);

        const first = flow[0].steps;
        expect(keys(first).slice(0, 3)).toEqual([
          'intention',
          'takbir',
          'openingRecitation',
        ]);
        expect(recitationOf(first, 'openingRecitation')).toEqual(
          expect.arrayContaining(['subhaneke', 'euzuBesmele', 'fatiha']),
        );

        const last = flow[flow.length - 1].steps;
        expect(keys(last).slice(-2)).toEqual(['finalSitting', 'salam']);
        expect(recitationOf(last, 'finalSitting')).toEqual([
          'ettehiyyatu',
          'salliBarik',
          'rabbenaAtina',
          'rabbenagfirli',
        ]);

        if (part.rakats > 2) {
          expect(recitationOf(flow[1].steps, 'firstSitting')).toEqual(
            part.kind === 'sunnahGhayr'
              ? ['ettehiyyatu', 'salliBarik']
              : ['ettehiyyatu'],
          );
        }
        for (const rakat of flow) {
          expect(rakat.steps.filter(step => step.key === 'ruku')).toHaveLength(
            1,
          );
          expect(rakat.steps.filter(step => step.key === 'sajda')).toHaveLength(
            1,
          );
          const recitation = recitationOf(rakat.steps, 'recitation');
          if (recitation && part.kind === 'fard' && rakat.number > 2) {
            // Farzların 3. ve 4. rekâtında yalnız Fâtiha
            expect(recitation).toEqual(['fatiha']);
          } else if (recitation) {
            expect(recitation).toHaveLength(
              part.kind === 'sunnahGhayr' && rakat.number === 3 ? 4 : 2,
            );
          }
        }
        expect(
          flow.some(rakat => rakat.steps.some(step => step.key === 'qunut')),
        ).toBe(part.kind === 'witr');
      }
    }
    const witr = buildPartFlow(
      'isha',
      PRAYER_PARTS.isha[3],
      'male',
      TR.stepText,
    );
    expect(recitationOf(witr[2].steps, 'qunut')).toEqual([
      'tekbir',
      'kunut1',
      'kunut2',
    ]);
  });

  test.each([
    ['tr', TR],
    ['en', EN],
  ] as const)('%s: every step has text for men and women', (_, text) => {
    for (const prayer of PRAYER_IDS) {
      const info = text.prayers[prayer];
      expect(info.name && info.time && info.about).toBeTruthy();
      expect(info.notes.some(note => note.tone === 'shafii')).toBe(true);
      for (const part of PRAYER_PARTS[prayer]) {
        expect(text.partName(part)).toBeTruthy();
        expect(text.intention(prayer, part)).toBeTruthy();
        for (const gender of GENDERS) {
          for (const rakat of buildPartFlow(
            prayer,
            part,
            gender,
            text.stepText,
          )) {
            for (const step of rakat.steps) {
              expect(step.title).toBeTruthy();
              expect(step.text.length).toBeGreaterThan(20);
            }
          }
        }
      }
    }
  });

  test('intentions and gender-specific instructions', () => {
    expect(TR.intention('dhuhr', PRAYER_PARTS.dhuhr[0])).toBe(
      'Niyet ettim Allah rızası için bugünkü öğle namazının ilk sünnetini kılmaya.',
    );
    expect(TR.intention('isha', PRAYER_PARTS.isha[3])).toBe(
      'Niyet ettim Allah rızası için vitir namazını kılmaya.',
    );
    expect(EN.intention('fajr', PRAYER_PARTS.fajr[1])).toBe(
      'I intend, for the sake of Allah, to pray the two rak’ahs fard of today’s Fajr prayer.',
    );
    const takbir = (gender: Gender) =>
      buildPartFlow('fajr', PRAYER_PARTS.fajr[0], gender, TR.stepText)[0]
        .steps[1].text;
    expect(takbir('male')).toContain('kulak hizasına');
    expect(takbir('female')).toContain('omuz hizasına');
  });
});

describe('movements', () => {
  test('every movement is described for men and women in both languages', () => {
    for (const language of ['tr', 'en'] as const) {
      for (const id of POSTURE_IDS) {
        const text = POSTURE_TEXT[language][id];
        expect(text.name && text.title && text.summary).toBeTruthy();
        expect(text.details.male.length).toBeGreaterThanOrEqual(3);
        expect(text.details.female.length).toBeGreaterThanOrEqual(3);
      }
    }
  });

  test('drawings stay inside the picture and differ for men and women', () => {
    for (const id of POSTURE_IDS) {
      for (const gender of GENDERS) {
        const shapes = postureShapes(id, gender);
        expect(shapes.length).toBeGreaterThan(8);
        for (const shape of shapes) {
          const values =
            shape.type === 'line'
              ? [shape.x1, shape.y1, shape.x2, shape.y2]
              : shape.type === 'circle'
              ? [shape.cx, shape.cy]
              : [];
          for (const value of values) {
            expect(value).toBeGreaterThanOrEqual(0);
            expect(value).toBeLessThanOrEqual(100);
          }
        }
      }
      expect(postureShapes(id, 'male')).not.toEqual(
        postureShapes(id, 'female'),
      );
    }
  });
});

describe('guide home and prayer pages', () => {
  jest.setTimeout(30000);

  const textOf = (tree: ReactTestRenderer.ReactTestRenderer) =>
    tree.root
      .findAllByType(Text)
      .map(node => [node.props.children].flat().join(''))
      .join('\n');

  const press = async (
    tree: ReactTestRenderer.ReactTestRenderer,
    label: string,
  ) => {
    const node =
      tree.root.findAll(
        item =>
          item.props.accessibilityLabel === label &&
          typeof item.props.onPress === 'function',
      )[0] ??
      (() => {
        let target = tree.root
          .findAllByType(Text)
          .find(
            text => [text.props.children].flat().join('') === label,
          )?.parent;
        while (target && typeof target.props.onPress !== 'function') {
          target = target.parent;
        }
        return target;
      })();
    if (!node) {
      throw new Error(`no button: ${label}`);
    }
    await ReactTestRenderer.act(async () => {
      node.props.onPress();
    });
  };

  const render = async () => {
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
    return tree;
  };

  afterEach(() => {
    ReactTestRenderer.act(() => setGuideGender('male'));
  });

  test('a prayer page shows each part rak’ah by rak’ah', async () => {
    const tree = await render();
    const home = textOf(tree);
    expect(home).toContain('Beş Vakit Namaz');
    expect(home).toContain('Namaza Yeni Başlayanlar İçin');
    expect(home).toContain('Namazın Hareketleri');

    await press(tree, 'Akşam Namazı');
    let page = textOf(tree);
    expect(page).toContain('Güneşin batışından yatsı vaktinin girişine kadar');
    expect(page).toContain(
      'Niyet ettim Allah rızası için bugünkü akşam namazının farzını kılmaya.',
    );
    expect(page).toContain('3. Rekât');
    expect(page).toContain('İlk oturuş');
    expect(page).toContain('kulak hizasına');

    await press(tree, 'Kadın');
    page = textOf(tree);
    expect(page).toContain('omuz hizasına');
    expect(page).not.toContain('kulak hizasına');

    await press(tree, 'Sonraki bölüm');
    page = textOf(tree);
    expect(page).toContain(
      'Niyet ettim Allah rızası için bugünkü akşam namazının sünnetini kılmaya.',
    );
    expect(page).not.toContain('3. Rekât');

    await ReactTestRenderer.act(async () => tree.unmount());
  });

  test('movements page and search', async () => {
    const tree = await render();
    await press(tree, 'Namazın Hareketleri');
    let page = textOf(tree);
    expect(page).toContain('Secde');
    expect(page).toContain(POSTURE_TEXT.tr.sajda.details.male[1]);

    await press(tree, 'Secde: Kadın');
    page = textOf(tree);
    expect(page).toContain(POSTURE_TEXT.tr.sajda.details.female[1]);

    await press(tree, 'Geri');
    const input = tree.root.findByType(TextInput);
    await ReactTestRenderer.act(async () => {
      input.props.onChangeText('tesehhud');
    });
    await ReactTestRenderer.act(async () => {
      input.props.onChangeText('ettehiyyatu');
    });
    page = textOf(tree);
    expect(page).toMatch(/\d+ sonuç/);
    expect(page).toContain('Ettehiyyâtü');

    await ReactTestRenderer.act(async () => tree.unmount());
  });
});
