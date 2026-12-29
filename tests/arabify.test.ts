import { describe, expect, it } from 'vitest';
import {
  arabicSlugify,
  isArabicText,
  isValidArabPhone,
  matchesArabic,
  normalizeArabic,
  normalizeArabPhone,
  removeTashkeel,
  removeTatweel,
  toArabicDigits,
  toEnglishDigits,
} from '../src/index.js';

describe('normalizeArabic', () => {
  it('normalizes hamza variants, taa marbuta, alef maksura, tashkeel, and tatweel', () => {
    expect(normalizeArabic('أحمد إبراهيم آمال ٱسم')).toBe('احمد ابراهيم امال اسم');
    expect(normalizeArabic('مدرسة مصطفى على القاهرة')).toBe('مدرسه مصطفي علي القاهره');
    expect(normalizeArabic('بِسْمِ اللَّهِ مــــرحباً')).toBe('بسم الله مرحبا');
  });

  it('handles empty strings, extra spaces, and mixed text', () => {
    expect(normalizeArabic('')).toBe('');
    expect(normalizeArabic('   أحمد   علي  ')).toBe('احمد علي');
    expect(normalizeArabic('أهلاً Next.js 15 🚀 مدرسة')).toBe('اهلا Next.js 15 🚀 مدرسه');
  });

  it('respects option flags', () => {
    expect(
      normalizeArabic('مدرسة مصطفى', {
        normalizeTaaMarbuta: false,
        normalizeAlefMaksura: false,
      }),
    ).toBe('مدرسة مصطفى');
  });

  it('removes only tashkeel or tatweel individually', () => {
    expect(removeTashkeel('مُحَمَّدٌ أَحْمَدُ')).toBe('محمد أحمد');
    expect(removeTatweel('الســــلام علـيكم')).toBe('السلام عليكم');
  });
});

describe('digits conversion', () => {
  it('converts Eastern Arabic and Persian digits to English digits', () => {
    expect(toEnglishDigits('٠١٢٣٤٥٦٧٨٩')).toBe('0123456789');
    expect(toEnglishDigits('۰۱۲۳۴۵۶۷۸۹')).toBe('0123456789');
    expect(toEnglishDigits('السعر ١٢٣.٤٥ ج.م')).toBe('السعر 123.45 ج.م');
  });

  it('converts English digits to Eastern Arabic digits', () => {
    expect(toArabicDigits('0123456789')).toBe('٠١٢٣٤٥٦٧٨٩');
    expect(toArabicDigits('2026/12/24')).toBe('٢٠٢٦/١٢/٢٤');
  });
});

describe('Arabic validation & phone numbers', () => {
  it('validates Arabic text with optional numbers and punctuation', () => {
    expect(isArabicText('محمد أحمد علي')).toBe(true);
    expect(isArabicText('محمد Ahmed')).toBe(false);
    expect(isArabicText('')).toBe(false);
    expect(isArabicText('خبرة ٥ سنوات!', { allowNumbers: true, allowPunctuation: true })).toBe(true);
  });

  it('normalizes and validates Arab mobile phone numbers', () => {
    expect(normalizeArabPhone('+٢٠ ١٠ ١٢٣٤ ٥٦٧٨')).toBe('+201012345678');
    expect(normalizeArabPhone('00966 55-123-4567')).toBe('+966551234567');

    const validNumbers = [
      '01012345678',
      '+201012345678',
      '00201112345678',
      '٠١٠٠١٢٣٤٥٦٧',
      '+966551234567',
      '+971501234567',
      '+96551234567',
      '+97450123456',
      '+97336123456',
      '+96891234567',
      '+962791234567',
    ];
    for (const num of validNumbers) {
      expect(isValidArabPhone(num)).toBe(true);
    }

    expect(isValidArabPhone('01912345678')).toBe(false);
    expect(isValidArabPhone('+14155552671')).toBe(false);
    expect(isValidArabPhone('+201012345678', ['EG'])).toBe(true);
    expect(isValidArabPhone('+966551234567', ['EG'])).toBe(false);
  });
});

describe('arabicSlugify & matchesArabic', () => {
  it('creates clean Arabic and transliterated SEO slugs', () => {
    expect(arabicSlugify('دليل بناء تطبيقات Next.js بالعربية!')).toBe('دليل-بناء-تطبيقات-nextjs-بالعربية');
    expect(arabicSlugify('أهلاً بك في القاهرة 2026', { transliterate: true })).toBe('ahla-bk-fy-alqahrh-2026');
  });

  it('matches every normalized query term in any order', () => {
    expect(matchesArabic('أحمد إبراهيم', 'ابراهيم احمد')).toBe(true);
    expect(matchesArabic('مَدْرَسَةُ النُّورِ الجَدِيدَة', '  الجديده\tمدرسه  ')).toBe(true);
    expect(matchesArabic('أحمد إبراهيم', 'احمد خالد')).toBe(false);
  });

  it('performs smart normalized Arabic search matching', () => {
    expect(matchesArabic('أحمد إبراهيم', 'احمد')).toBe(true);
    expect(matchesArabic('مُصْطَفَى خَالِد', 'مصطفي')).toBe(true);
    expect(matchesArabic('القاهرة الجديدة', 'القاهره')).toBe(true);
    expect(matchesArabic('القاهرة', 'الرياض')).toBe(false);
    expect(matchesArabic('القاهرة', '   ')).toBe(true);
  });
});

describe('prototype-lookup safety', () => {
  it('treats inherited Object.prototype names as unknown country codes', () => {
    for (const code of ['constructor', 'toString', '__proto__'] as never[]) {
      expect(isValidArabPhone('+201012345678', [code])).toBe(false);
    }
    expect(isValidArabPhone('+201012345678', ['EG'])).toBe(true);
  });
});
