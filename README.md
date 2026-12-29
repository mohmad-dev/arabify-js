# @mohmad-dev/arabify-js

[![CI](https://img.shields.io/github/actions/workflow/status/mohmad-dev/arabify-js/ci.yml?branch=main&label=tests&style=flat-square)](https://github.com/mohmad-dev/arabify-js/actions)
[![License](https://img.shields.io/github/license/mohmad-dev/arabify-js?style=flat-square)](LICENSE)

Zero-dependency TypeScript toolkit for **Arabic text normalization**, **numeral conversion**, **Arab mobile phone validation**, **SEO slugify**, and **smart client-side Arabic search** — built for Next.js, React, and Node.js.

> Looking for the Laravel backend companion? Check out **[mohmad-dev/arabify](https://github.com/mohmad-dev/arabify)** for PHP/Laravel.

## Why?

Arabic search and forms break in every web app:
- Searching for `احمد` misses `أحمد`, `إحمد`, and `آحمد`.
- Searching for `فاطمه` misses `فاطمة`, and `مصطفي` misses `مصطفى`.
- Pasting `٠١٠١٢٣٤٥٦٧٨` breaks numeric inputs and phone validators.

```ts
// Before
'أحمد إبراهيم'.includes('احمد'); // false

// After
import { matchesArabic } from '@mohmad-dev/arabify-js';
matchesArabic('أحمد إبراهيم', 'احمد'); // true
```

## Installation

```bash
npm install @mohmad-dev/arabify-js
```

## API

### Text Normalization

```ts
import { normalizeArabic, removeTashkeel, removeTatweel } from '@mohmad-dev/arabify-js';

normalizeArabic('أحمد إبراهيم آمال'); // "احمد ابراهيم امال"
normalizeArabic('بِسْمِ اللَّهِ مــــرحباً'); // "بسم الله مرحبا"
normalizeArabic('مدرسة مصطفى', {
  normalizeTaaMarbuta: false,
  normalizeAlefMaksura: false,
}); // "مدرسة مصطفى"

removeTashkeel('مُحَمَّدٌ أَحْمَدُ'); // "محمد أحمد"
removeTatweel('الســــلام علـيكم'); // "السلام عليكم"
```

### Digit Conversion

```ts
import { toEnglishDigits, toArabicDigits } from '@mohmad-dev/arabify-js';

toEnglishDigits('السعر ١٢٣.٤٥ ج.م'); // "السعر 123.45 ج.م"
toEnglishDigits('۰۱۲۳۴۵۶۷۸۹');       // "0123456789"
toArabicDigits('2026/12/24');        // "٢٠٢٦/١٢/٢٤"
```

### Validation & Phone Normalization

```ts
import { isArabicText, isValidArabPhone, normalizeArabPhone } from '@mohmad-dev/arabify-js';

isArabicText('محمد أحمد علي'); // true
isArabicText('خبرة ٥ سنوات!', { allowNumbers: true, allowPunctuation: true }); // true

normalizeArabPhone('+٢٠ ١٠ ١٢٣٤ ٥٦٧٨'); // "+201012345678"
isValidArabPhone('٠١٠٠١٢٣٤٥٦٧');        // true (EG, SA, AE, KW, QA, BH, OM, JO)
isValidArabPhone('+201012345678', ['EG']); // true
```

### SEO Slugify & Smart Search

```ts
import { arabicSlugify, matchesArabic } from '@mohmad-dev/arabify-js';

arabicSlugify('دليل بناء تطبيقات Next.js بالعربية!');
// "دليل-بناء-تطبيقات-nextjs-بالعربية"

arabicSlugify('أهلاً بك في القاهرة 2026', { transliterate: true });
// "ahla-bk-fy-alqahrh-2026"

matchesArabic('مُصْطَفَى خَالِد', 'مصطفي'); // true
matchesArabic('أحمد إبراهيم', 'ابراهيم احمد'); // true
matchesArabic('أحمد إبراهيم', 'احمد خالد'); // false
```

`matchesArabic` normalizes the text and query, then checks each whitespace-separated
term as a substring. The terms can appear in any order. One missing term makes the
match fail. An empty query still matches.

## Scripts

```bash
npm run typecheck
npm test
npm run build
```

## License

MIT © [mohmad-dev](https://github.com/mohmad-dev)
