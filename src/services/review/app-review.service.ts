import { ANDROID_PACKAGE_ID, IOS_APP_STORE_URL } from '@env';
import { Linking, Platform } from 'react-native';

import InAppReview from 'react-native-in-app-review';

const ANDROID_PLAY_STORE_URL = `https://play.google.com/store/apps/details?id=${ANDROID_PACKAGE_ID}`;

export async function rateKhudSe(): Promise<void> {
  try {
    if (!InAppReview.isAvailable()) {
      console.warn('In-app review not available:');
      await openStoreListing();
      return;
    }

    console.info('In-app review available:');

    const result = await InAppReview.RequestInAppReview();
    console.info('In-app review available:', result);

    // Android returns whether the review flow finished.
    // iOS returns whether the review flow was launched.
    if (Platform.OS === 'android' && !result) {
      await openStoreListing();
    }
  } catch (error) {
    console.warn('In-app review failed:', error);
    await openStoreListing();
  }
}

async function openStoreListing(): Promise<void> {
  const storeUrl =
    Platform.OS === 'ios' ? IOS_APP_STORE_URL : ANDROID_PLAY_STORE_URL;

  if (storeUrl) {
    await Linking.openURL(storeUrl);
  } else {
    console.warn('Store URL is not defined for the current platform.');
  }
}

export async function rateKhudSeDirectly(): Promise<void> {
  const url =
    Platform.OS === 'android'
      ? `https://play.google.com/store/apps/details?id=${ANDROID_PACKAGE_ID}`
      : IOS_APP_STORE_URL;

  try {
    await Linking.openURL(url);
  } catch (error) {
    console.warn('Unable to open store listing:', error);
  }
}
