/**
 * Where FourSets can be downloaded.
 *
 * Flip ANDROID_LIVE to true once the Google Play listing is published: the
 * Google Play rows on the home page and on /app then become real links.
 */
export const ANDROID_LIVE = false;

export const PLAY_URL = 'https://play.google.com/store/apps/details?id=com.foursets.app';

export interface Store {
  name: string;
  platform: string;
  /** Omit, or leave `live` false, for a store the app isn't on yet. */
  href?: string;
  live: boolean;
}

export const GOOGLE_PLAY: Store = {
  name: 'Google Play',
  platform: 'Android 8.0+',
  href: PLAY_URL,
  live: ANDROID_LIVE,
};

export const APP_STORE: Store = {
  name: 'App Store',
  platform: 'iOS 17+',
  live: false,
};
