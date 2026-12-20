/**
 * Pure helpers for "follow the device" settings. Kept free of React so they are tested directly.
 */

/**
 * Apple devices (iPhone, iPad, Mac). iPadOS Safari reports itself as a Mac, which is fine: both are
 * Apple. An Android user agent always wins, even if the platform string says otherwise.
 */
export function isAppleDevice(ua: string, platform = ''): boolean {
  if (/Android/i.test(ua)) return false;
  if (ua) return /iPhone|iPad|iPod|Macintosh|Mac OS X/i.test(ua);
  return /^(Mac|iPhone|iPad|iPod)/i.test(platform);
}

/**
 * The glass level that matches the device's accessibility settings on Apple devices. Websites can't
 * read iOS's own Liquid Glass "Clear / Tinted" choice, so this uses what browsers do expose: Reduce
 * Transparency turns glass off, Increase Contrast makes it subtle, otherwise the standard level.
 */
export function deviceGlass(opts: { reducedTransparency: boolean; moreContrast: boolean }, standard = 60): number {
  if (opts.reducedTransparency) return 0;
  if (opts.moreContrast) return 30;
  return standard;
}
