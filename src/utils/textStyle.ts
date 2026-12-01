/**
 * Caption formatting with Unicode characters.
 *
 * Social networks only accept plain text in posts, so "bold" or "underline" can't be markup. Instead we swap
 * letters for their Unicode Mathematical Sans-Serif look-alikes (𝗕𝗼𝗹𝗱, 𝘐𝘵𝘢𝘭𝘪𝘤) and add combining marks
 * (u̲n̲d̲e̲r̲l̲i̲n̲e̲, s̶t̶r̶i̶k̶e̶). The result is still plain text and looks the same on every network.
 */

export type TTextStyle = "bold" | "italic" | "underline" | "strike";

const UNDERLINE = 0x0332;
const STRIKE = 0x0336;

/** First code point of each Sans-Serif alphabet (A, then a). */
const ALPHABETS = [
  { upper: 0x1d5d4, lower: 0x1d5ee, bold: true, italic: false },
  { upper: 0x1d608, lower: 0x1d622, bold: false, italic: true },
  { upper: 0x1d63c, lower: 0x1d656, bold: true, italic: true },
];
/** Sans-Serif bold digits (there are no italic digits). */
const BOLD_DIGITS = 0x1d7ec;

interface IGlyph {
  base: string;
  bold: boolean;
  italic: boolean;
  underline: boolean;
  strike: boolean;
}

function decode(cp: number): IGlyph {
  const plain = { underline: false, strike: false };
  for (const a of ALPHABETS) {
    if (cp >= a.upper && cp < a.upper + 26) return { base: String.fromCharCode(65 + cp - a.upper), bold: a.bold, italic: a.italic, ...plain };
    if (cp >= a.lower && cp < a.lower + 26) return { base: String.fromCharCode(97 + cp - a.lower), bold: a.bold, italic: a.italic, ...plain };
  }
  if (cp >= BOLD_DIGITS && cp < BOLD_DIGITS + 10) return { base: String.fromCharCode(48 + cp - BOLD_DIGITS), bold: true, italic: false, ...plain };
  return { base: String.fromCodePoint(cp), bold: false, italic: false, ...plain };
}

function encode(g: IGlyph): string {
  let out = g.base;
  const code = g.base.charCodeAt(0);
  const isUpper = g.base.length === 1 && code >= 65 && code <= 90;
  const isLower = g.base.length === 1 && code >= 97 && code <= 122;
  const isDigit = g.base.length === 1 && code >= 48 && code <= 57;
  const alphabet = ALPHABETS.find((a) => a.bold === g.bold && a.italic === g.italic);
  if (alphabet && isUpper) out = String.fromCodePoint(alphabet.upper + code - 65);
  else if (alphabet && isLower) out = String.fromCodePoint(alphabet.lower + code - 97);
  else if (g.bold && isDigit) out = String.fromCodePoint(BOLD_DIGITS + code - 48);
  if (g.underline) out += String.fromCodePoint(UNDERLINE);
  if (g.strike) out += String.fromCodePoint(STRIKE);
  return out;
}

/** Splits text into glyphs, attaching underline/strike marks to the character before them. */
function parse(text: string): IGlyph[] {
  const glyphs: IGlyph[] = [];
  for (const ch of text) {
    const cp = ch.codePointAt(0)!;
    const prev = glyphs.at(-1);
    if (cp === UNDERLINE && prev) prev.underline = true;
    else if (cp === STRIKE && prev) prev.strike = true;
    else glyphs.push(decode(cp));
  }
  return glyphs;
}

const isAsciiLetter = (s: string) => /^[A-Za-z]$/.test(s);
const isAsciiDigit = (s: string) => /^[0-9]$/.test(s);
/** Line marks go on visible characters and spaces, but never on line breaks or inside emoji sequences. */
const canMark = (s: string) => s !== "\n" && s !== "\r" && !/\p{Extended_Pictographic}|‍|[︎️]/u.test(s);

function applies(g: IGlyph, style: TTextStyle) {
  if (style === "bold") return isAsciiLetter(g.base) || isAsciiDigit(g.base);
  if (style === "italic") return isAsciiLetter(g.base);
  return canMark(g.base);
}

/** Turns a style on for the whole text, or off if every character it applies to already has it. */
export function toggleStyle(text: string, style: TTextStyle): string {
  const glyphs = parse(text);
  const targets = glyphs.filter((g) => applies(g, style));
  if (!targets.length) return text;
  const on = !targets.every((g) => g[style]);
  targets.forEach((g) => (g[style] = on));
  return glyphs.map(encode).join("");
}

/** Removes all formatting, back to plain characters. */
export function clearStyles(text: string): string {
  return parse(text)
    .map((g) => encode({ ...g, bold: false, italic: false, underline: false, strike: false }))
    .join("");
}

/** True for a combining mark this module adds (so a selection can be extended over it). */
export const isStyleMark = (ch: string | undefined) => ch === String.fromCodePoint(UNDERLINE) || ch === String.fromCodePoint(STRIKE);
