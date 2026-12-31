/*
 * The sign wall: the everyday word for "home" in each of Remlo's languages,
 * keyed by the codes in languages.ts. The sign fonts hold only these glyphs,
 * so a changed word needs a new subset (see src/assets/fonts/README.md).
 */
import { languages } from './languages';

const home: Record<string, string> = {
  en: 'Home',
  ta: 'வீடு',
  hi: 'घर',
  bn: 'বাড়ি',
  my: 'အိမ်',
  si: 'ගෙදර',
  fil: 'Tahanan',
  id: 'Rumah',
  zh: '家',
  th: 'บ้าน',
  ur: 'گھر',
  vi: 'Nhà',
};

export const signs = languages.map((language) => {
  const word = home[language.code];
  if (!word) throw new Error(`signs.ts has no word for "${language.code}"`);
  return { ...language, word };
});
