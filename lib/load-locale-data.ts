import type { Locale } from "./locale";

type DataModule<T> = { default: T };

/**
 * Creates a cached per-locale loader with an English fallback.
 * Loaders are passed explicitly so bundlers can statically analyze the imports.
 */
export function createLocaleDataLoader<T>(
  loaders: Record<Locale, () => Promise<DataModule<T>>>
): (locale: Locale) => Promise<T> {
  const cache = new Map<Locale, T>();

  return async (locale: Locale): Promise<T> => {
    const cached = cache.get(locale);
    if (cached) return cached;

    let data: T;
    try {
      data = (await loaders[locale]()).default;
    } catch {
      data = (await loaders.en()).default;
    }

    cache.set(locale, data);
    return data;
  };
}
