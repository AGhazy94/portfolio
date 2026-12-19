---
title: 'Adding Arabic RTL to a website: what broke and the fixes'
description: 'What broke when this site went live in Arabic: line height, font weight and size, English inside Arabic text, punctuation and the share image, with each fix.'
published: 2026-11-29
updated: 2026-11-29
service: arabic-rtl-web-apps
relatedArticles:
  - mistakes-in-arabic-rtl-web-apps
imageAlt: 'Two mirrored page panels; on the right-to-left one, a blue gauge widens the space between lines, with a small share card below'
faq:
  - question: Is setting dir="rtl" enough to add Arabic?
    answer: It flips the text flow. It doesn't fix line height, font weight, English words inside Arabic sentences, punctuation or images drawn at build time.
  - question: Do I need a separate Arabic font?
    answer: On this site, yes. The English fonts have no Arabic letters, so I load an Arabic font, Readex Pro, that holds Arabic letters only. English words inside an Arabic sentence keep the English font.
  - question: Should a site open in Arabic by country?
    answer: I go by the browser's language. A visitor in the Gulf with an English browser gets English. A language picked in the header wins from then on.
---

This site went live in Arabic on 26 November 2026, with 278 interface strings and 21 long pages translated. The layout mirrored once I moved spacing and alignment to logical properties, so one set of styles serves both directions.

What broke was type and mixed text. Font sizes and font weights are different between Arabic and English, and the line height is different. These are the things that went wrong, with the fix for each.

## Line height

English headings on this site sit tight, at about 1.05. Arabic needs more room above and below the line for its marks and dots.

On a service page, a hamza with a mark above it touched the line over it. The mark reaches 1.32 of the font size, and the headline was set at 1.3. I raised Arabic titles that wrap to 1.45, which gave that hamza 6 pixels of clearance.

## Weight, size and spacing

The same weight number isn't the same weight. At 600, the Arabic face drew its stems 24% thicker than the English heading face I used at the time, so an Arabic heading looked bolder than its English twin. Arabic headings went down to 500.

Arabic letters sit lower than the height of English lowercase letters. A 13px caption read a size smaller in Arabic, so Arabic captions are 14px.

English headings here use negative letter spacing. Arabic letters join up, and any spacing pulls the words apart, so Arabic gets none.

The English headline has one word in italics. A slanted Arabic face reads as an error, so in Arabic that word keeps only its colour.

## English inside Arabic

The Arabic font file holds Arabic letters only. English words inside an Arabic sentence fall through to the English font, so a product name looks the same in both languages.

- Inline code flipped. `dir="rtl"` showed up as `"dir="rtl`. Code is now set left to right and isolated from the sentence around it
- My email address broke apart on Arabic pages. It stays whole and left to right
- "Full-Stack" wrapped at its hyphen and left the hyphen on the far side of the line. Hyphenated English words no longer wrap

## Punctuation and digits

Arabic has its own comma. A list joined with the English one looks wrong, so the separator is translated like any other string. Some lines that ended in a link carried two marks, an Arabic question mark and a full stop. I fixed those in the copy.

Dates are written in Arabic with Latin digits. This site's readers see prices, versions and years in Latin digits, and the dates match the English pages.

## The share image

The picture a link shows when it's shared is drawn at build time by a library called satori. It shapes Arabic letters but has no bidirectional text support, so it sets every word left to right. An Arabic line came out in the wrong order.

I lay each Arabic line out word by word, right to left, and keep runs of English words whole. The background picture is mirrored for the Arabic card.

## Which language opens first

The site opens in Arabic when the browser's first language is Arabic. It doesn't go by country, so a Gulf visitor who reads English keeps English. Picking a language in the header sets a cookie, and that choice wins from then on.

## Two checks in the build

The build stops if an interface string has no Arabic translation, or if a translation drops a link or a placeholder from the English.

A second check fails the build when an Arabic page links to an English page that has an Arabic version.

## See it live

[The Arabic version of this site](/ar/) and the English one share the same components. [Mistakes in Arabic RTL web apps](/blog/mistakes-in-arabic-rtl-web-apps/) has the wider list.

I build [bilingual and Arabic web apps](/services/arabic-rtl-web-apps/) as a full-stack product engineer. If you have a product that looks almost right in Arabic, send it through the form below.
