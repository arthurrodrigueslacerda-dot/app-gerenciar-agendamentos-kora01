export const locales = [
  'pt-PT', // Português de Portugal (padrão)
  'pt-BR', // Português do Brasil
  'en',    // Inglês
  'es',    // Espanhol
  'fr',    // Francês
  'de',    // Alemão
  'it',    // Italiano
  'nl',    // Holandês
  'sv',    // Sueco
  'pl',    // Polonês
  'tr',    // Turco
  'ru',    // Russo
  'ar',    // Árabe
  'zh',    // Chinês (simplificado)
  'ja',    // Japonês
  'ko',    // Coreano
  'hi',    // Hindi
  'bn',    // Bengali
  'ur',    // Urdu
  'id',    // Indonésio
  'sw',    // Suaíli
  'vi',    // Vietnamita
  'th',    // Tailandês
] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'pt-PT';

export const localeNames: Record<Locale, string> = {
  'pt-PT': 'Português (Portugal)',
  'pt-BR': 'Português (Brasil)',
  'en': 'English',
  'es': 'Español',
  'fr': 'Français',
  'de': 'Deutsch',
  'it': 'Italiano',
  'nl': 'Nederlands',
  'sv': 'Svenska',
  'pl': 'Polski',
  'tr': 'Türkçe',
  'ru': 'Русский',
  'ar': 'العربية',
  'zh': '简体中文',
  'ja': '日本語',
  'ko': '한국어',
  'hi': 'हिन्दी',
  'bn': 'বাংলা',
  'ur': 'اردو',
  'id': 'Bahasa Indonesia',
  'sw': 'Kiswahili',
  'vi': 'Tiếng Việt',
  'th': 'ไทย',
};

export const currencies = {
  EUR: { symbol: '€', name: 'Euro' },
  USD: { symbol: '$', name: 'US Dollar' },
  GBP: { symbol: '£', name: 'British Pound' },
  BRL: { symbol: 'R$', name: 'Brazilian Real' },
  JPY: { symbol: '¥', name: 'Japanese Yen' },
  CNY: { symbol: '¥', name: 'Chinese Yuan' },
  INR: { symbol: '₹', name: 'Indian Rupee' },
  TRY: { symbol: '₺', name: 'Turkish Lira' },
  RUB: { symbol: '₽', name: 'Russian Ruble' },
  AED: { symbol: 'د.إ', name: 'UAE Dirham' },
  SAR: { symbol: 'ر.س', name: 'Saudi Riyal' },
  IDR: { symbol: 'Rp', name: 'Indonesian Rupiah' },
  THB: { symbol: '฿', name: 'Thai Baht' },
  VND: { symbol: '₫', name: 'Vietnamese Dong' },
  KRW: { symbol: '₩', name: 'South Korean Won' },
  PLN: { symbol: 'zł', name: 'Polish Zloty' },
  SEK: { symbol: 'kr', name: 'Swedish Krona' },
} as const;

export const timezones = [
  'Europe/Lisbon',
  'Europe/London',
  'Europe/Paris',
  'Europe/Berlin',
  'Europe/Madrid',
  'Europe/Rome',
  'Europe/Amsterdam',
  'Europe/Stockholm',
  'Europe/Warsaw',
  'Europe/Istanbul',
  'Europe/Moscow',
  'America/Sao_Paulo',
  'America/New_York',
  'America/Los_Angeles',
  'America/Chicago',
  'America/Mexico_City',
  'Asia/Dubai',
  'Asia/Riyadh',
  'Asia/Kolkata',
  'Asia/Dhaka',
  'Asia/Jakarta',
  'Asia/Bangkok',
  'Asia/Ho_Chi_Minh',
  'Asia/Shanghai',
  'Asia/Tokyo',
  'Asia/Seoul',
  'Australia/Sydney',
  'Pacific/Auckland',
] as const;
