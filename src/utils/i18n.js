import ro from "../i18n/ro.json";
import bg from "../i18n/bg.json";
import hu from "../i18n/hu.json";
import ua from "../i18n/ua.json";

const dict = { ro, bg, hu, ua };

export function t(lang, key) {
  const langDict = dict[lang] || dict.ro;

  const parts = key.split(".");
  let value = langDict;

  for (const p of parts) {
    value = value?.[p];
  }

  return value || key;
}
