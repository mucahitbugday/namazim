import { Language } from '../i18n';

const pad = (n: number) => String(n).padStart(2, '0');

/** Yedek zamanı: "15.12.2026 14:05" (tr) / "15/12/2026 14:05" (en) */
export function formatBackupTime(iso: string, language: Language): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) {
    return '';
  }
  const separator = language === 'tr' ? '.' : '/';
  return (
    [pad(date.getDate()), pad(date.getMonth() + 1), date.getFullYear()].join(
      separator,
    ) + ` ${pad(date.getHours())}:${pad(date.getMinutes())}`
  );
}
