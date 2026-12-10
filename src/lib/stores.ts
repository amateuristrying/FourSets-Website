/**
 * Where FourSets can be downloaded.
 *
 * Flip ANDROID_LIVE to true once the Google Play listing is published: the
 * Google Play rows on the home page and on /app then become real links.
 */
export const ANDROID_LIVE = false;

export const PLAY_URL = 'https://play.google.com/store/apps/details?id=com.foursets.app';

/**
 * The signed APK from the newest GitHub release of the app repository. Pushing an
 * `android-v*` tag there publishes a new release, and this link follows it.
 */
export const APK_URL =
  'https://github.com/amateuristrying/FourSets/releases/latest/download/foursets-android.apk';

export interface Store {
  name: string;
  platform: string;
  /** Omit, or leave `live` false, for a store the app isn't on yet. */
  href?: string;
  live: boolean;
  /** A direct file download (same tab, ↓) rather than a store page (new tab, ↗). */
  download?: boolean;
}

export const ANDROID_APK: Store = {
  name: 'Android APK',
  platform: 'Android 8.0+ · 7 MB',
  href: APK_URL,
  live: true,
  download: true,
};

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

/** Shown under any list that offers the APK. */
export const APK_HINT =
  'APK: open the downloaded file and allow your browser to install apps when Android asks.';
