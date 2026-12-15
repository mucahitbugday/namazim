import type { ReligiousDayId } from '../religious/religiousDays';
import type { DhikrId, TesbihatGroupId } from '../data/tesbihat';
import { PrayerId } from '../types';

export type Language = 'tr' | 'en';
/** "system" => telefon dili */
export type LanguagePreference = 'system' | Language;

export const SUPPORTED_LANGUAGES: Language[] = ['tr', 'en'];
/** Telefon dili desteklenmiyorsa kullanılacak dil */
export const DEFAULT_LANGUAGE: Language = 'tr';

export interface Translations {
  /** Dilin kendi adıyla gösterimi, ör. "Türkçe" */
  languageName: string;
  /** Saat biçimi: true => 13:05, false => 1:05 PM */
  clock24h: boolean;
  prayers: Record<PrayerId, string>;
  hero: {
    remaining: string;
    now: string;
    next: (prayer: string) => string;
    /** Güneşin doğuşu (imsak vaktinin bitişi) */
    sunrise: string;
  };
  date: { weekdays: string[]; months: string[]; hijriMonths: string[] };
  countries: Record<string, string>;
  location: {
    findingTitle: string;
    findingCaption: string;
    updating: string;
    deniedDefault: string;
    deniedCached: string;
    unavailableDefault: string;
    unavailableCached: string;
    refreshHint: (place: string) => string;
  };
  places: {
    title: string;
    current: string;
    currentHint: (place: string) => string;
    locating: string;
    denied: string;
    unavailable: string;
    saved: string;
    empty: string;
    add: string;
    addTitle: string;
    back: string;
    searchPlaceholder: string;
    noResults: string;
    remove: (place: string) => string;
  };
  settings: {
    title: string;
    open: string;
    close: string;
    languageSection: string;
    systemLanguage: (current: string) => string;
    notificationsSection: string;
    atTime: string;
    atTimeHint: string;
    reminder: string;
    reminderHint: string;
    minutes: (n: number) => string;
    permissionDenied: string;
    exactAlarmOff: string;
    openSettings: string;
    testNotification: string;
    testNotificationHint: string;
    testNotificationSent: string;
    back: string;
    accountSection: string;
    guest: string;
    guestHint: string;
    signInWithGoogle: string;
    signingIn: string;
    signedInAs: string;
    signOut: string;
    signInFailed: string;
    playServicesMissing: string;
  };
  notifications: {
    channelPrayer: string;
    channelReminder: string;
    atTimeTitle: (prayer: string) => string;
    atTimeBody: (prayer: string) => string;
    reminderTitle: (prayer: string, minutes: number) => string;
    reminderBody: (prayer: string, time: string) => string;
    toggleLabel: (prayer: string) => string;
    testTitle: string;
    testBody: string;
  };
  calendar: {
    title: string;
    back: string;
    gregorian: string;
    hijri: string;
    today: string;
    day: string;
    /** Pazar ile başlar (Date.getDay sırası) */
    weekdaysShort: string[];
    monthNames: string[];
    monthsShort: string[];
    prevWeek: string;
    nextWeek: string;
    prevMonth: string;
    nextMonth: string;
  };
  menu: {
    open: string;
    close: string;
    /** Menü üstündeki görselde uygulama adı ve kısa açıklama */
    appName: string;
    tagline: string;
    tracker: string;
    trackerHint: string;
    tesbihat: string;
    tesbihatHint: string;
    fasting: string;
    fastingHint: string;
    guide: string;
    guideHint: string;
    version: (version: string) => string;
    /** Menünün en altındaki küçük butonlar */
    share: string;
    shareHint: string;
    rate: string;
    rateHint: string;
  };
  /** Sistem paylaşım menüsüne giden metin */
  shareApp: {
    title: string;
    message: (url: string) => string;
  };
  appUpdate: {
    title: string;
    requiredTitle: string;
    available: (version: string) => string;
    current: (version: string) => string;
    required: string;
    whatsNew: string;
    /** Sunucuda yenilik notu yoksa */
    defaultNote: string;
    update: string;
    later: string;
  };
  rateApp: {
    title: string;
    question: string;
    message: string;
    rate: string;
    later: string;
    never: string;
  };
  tracker: {
    back: string;
    today: string;
    progress: (done: number, total: number) => string;
    allDone: string;
    /** possible: ayın bugüne kadarki günleri × 5 vakit */
    monthSummary: (done: number, possible: number) => string;
    toggle: (prayer: string) => string;
    /** Vakti henüz girmemiş namazın satırında gösterilir */
    notYet: (time: string) => string;
  };
  prayedPrompt: {
    /** Namazın adı (vakit adından farklı olabilir: İmsak vakti → Sabah namazı) */
    prayerNames: Record<PrayerId, string>;
    title: string;
    ended: (prayer: string) => string;
    question: (prayer: string) => string;
    yes: string;
    no: string;
    later: string;
    hint: string;
  };
  fasting: {
    back: string;
    fasted: string;
    done: string;
    notDone: string;
    monthSummary: (days: number) => string;
    ramadan: string;
    toggle: (label: string) => string;
  };
  tesbihat: {
    back: string;
    tap: string;
    reset: string;
    restart: string;
    done: string;
    groups: Record<TesbihatGroupId, string>;
    groupHints: Record<TesbihatGroupId, string>;
    meanings: Record<DhikrId, string>;
    times: (count: number) => string;
    edit: string;
    finishEdit: string;
    add: string;
    emptyMine: string;
    emptyGroup: string;
    resetDefaults: string;
    remove: (name: string) => string;
    removeTitle: string;
    removeMessage: (name: string) => string;
    removeConfirm: string;
    cancel: string;
    form: {
      addTitle: string;
      editTitle: string;
      close: string;
      reading: string;
      readingPlaceholder: string;
      arabic: string;
      meaning: string;
      target: string;
      save: string;
      defaultNote: string;
    };
  };
  religious: {
    names: Record<ReligiousDayId, string>;
    descriptions: Record<ReligiousDayId, string>;
    nightLabel: string;
    dayLabel: string;
    feastDay: (name: string, day: number) => string;
    today: (name: string) => string;
    tonight: (name: string) => string;
    tomorrow: (name: string) => string;
    inDays: (days: number, name: string) => string;
    details: string;
    reminderToggle: string;
    reminderHint: string;
    notificationBody: string;
  };
  guide: {
    back: string;
    downloadTitle: string;
    downloadHint: string;
    downloadAction: string;
    downloading: (done: number, total: number) => string;
    downloaded: string;
    downloadFailed: string;
    retry: string;
    play: string;
    stop: string;
    preparing: string;
    audioFailed: string;
    noAudio: string;
    reading: string;
    meaning: string;
    recitedHere: string;
    topicCount: (n: number) => string;
    itemCount: (n: number) => string;
    sources: string;
    genderLabel: string;
    male: string;
    female: string;
    forMen: string;
    forWomen: string;
    figureLegend: string;
    shafiiTitle: string;
    rakats: (n: number) => string;
    intention: string;
    nextPart: string;
    goodToKnow: string;
    viewMovement: string;
    aboutSurahs: string;
    searchPlaceholder: string;
    clearSearch: string;
    results: (n: number) => string;
    noResults: string;
    fivePrayers: string;
    fivePrayersHint: string;
    movements: string;
    movementsHint: string;
    openMovements: string;
    beginnerPath: string;
    beginnerPathHint: string;
    allTopics: string;
    path: {
      wudu: { title: string; hint: string };
      conditions: { title: string; hint: string };
      times: { title: string; hint: string };
      movements: { title: string; hint: string };
      duas: { title: string; hint: string };
      surahs: { title: string; hint: string };
      firstPrayer: { title: string; hint: string };
    };
  };
  backup: {
    title: string;
    notConfigured: string;
    connecting: string;
    syncing: string;
    lastBackup: (time: string) => string;
    never: string;
    failed: string;
    awaitingChoice: string;
    backupNow: string;
    restore: string;
    restoreConfirmTitle: string;
    restoreConfirmMessage: string;
    cancel: string;
    restoreAction: string;
    restored: string;
    noBackup: string;
    restoreFailed: string;
    foundTitle: string;
    foundMessage: (time: string) => string;
    keepLocal: string;
  };
}
