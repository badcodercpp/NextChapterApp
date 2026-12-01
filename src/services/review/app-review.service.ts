import { ANDROID_PACKAGE_ID, IOS_APP_STORE_URL } from '@env';
import { Linking, Platform } from 'react-native';

import InAppReview from 'react-native-in-app-review';

const ANDROID_PLAY_STORE_URL = `https://play.google.com/store/apps/details?id=${ANDROID_PACKAGE_ID}`;

export async function rateKhudSe(): Promise<void> {
  try {
    if (InAppReview.isAvailable()) {
      await InAppReview.RequestInAppReview();
      return;
    }

    await openStoreListing();
  } catch (error) {
    console.warn('In-app review failed:', error);
    await openStoreListing();
  }
}

async function openStoreListing(): Promise<void> {
  const storeUrl =
    Platform.OS === 'ios' ? IOS_APP_STORE_URL : ANDROID_PLAY_STORE_URL;

  if (!storeUrl) {
    return;
  }

  await Linking.openURL(storeUrl);
}
