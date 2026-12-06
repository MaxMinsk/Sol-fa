import ru from './locales/ru.js';

const dictionaries = { ru };
export const language = 'ru';
export const copy = dictionaries[language];

export function message(key, values = {}) {
  return copy[key].replace(/\{(\w+)\}/g, (_, name) => values[name]);
}

