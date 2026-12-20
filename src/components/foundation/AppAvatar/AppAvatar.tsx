import {
  AppImagePreviewContent,
  AppPhotoModalShell,
} from '../AppImagePreviewModal/AppImagePreviewModal';
import { Image, View } from 'react-native';
import { PickedAvatar, pickAvatar } from '@/services/avatarPicker';
import React, { useImperativeHandle, useState } from 'react';
import {
  useLazyMeQuery,
  useUpdateProfileMutation,
  useUploadSingleFilesMutation,
} from '@/__generated__/graphql';

import type { AppAvatarProps } from './types';
import { AppFileChooseContent } from '../AppFileChooseModal';
import { AppPressable } from '../AppPressable';
import { AppText } from '../AppText';
import { AvatarSizes } from './variants';
import { RTKQueryFixedCacheKey } from '@/api/fixedCacheKey';
import { cn } from '@/utils';

type PhotoStep = 'actions' | 'view' | 'confirm';

export function AppAvatar({
  name,
  uri,
  source,
  size = 'md',
  className,
  onPress,
  enablePhotoActions = false,
  photoActionsRef,
  ...props
}: AppAvatarProps) {
  const [photoStep, setPhotoStep] = useState<PhotoStep | null>(null);
  const [picking, setPicking] = useState(false);

  const [selectedAvatar, setSelectedAvatar] = useState<PickedAvatar | null>(
    null,
  );

  const [loading, setLoading] = useState(false);

  // Forces React Native Image to request a fresh image after upload.
  const [avatarVersion, setAvatarVersion] = useState(Date.now());

  const [uploadSingleFiles] = useUploadSingleFilesMutation();

  const [triggerUpdateProfileMutation] = useUpdateProfileMutation({
    fixedCacheKey: RTKQueryFixedCacheKey.UPDATE_PROFILE,
  });

  const [triggerMeQuery] = useLazyMeQuery();

  useImperativeHandle(
    photoActionsRef,
    () => ({ open: () => setPhotoStep('actions') }),
    [],
  );

  const avatarSize = AvatarSizes[size];

  const initials =
    name
      ?.trim()
      .split(' ')
      .map(word => word[0])
      .join('')
      .slice(0, 2)
      .toUpperCase() ?? '';

  /**
   * Build a cache-busted remote image URL.
   */
  const getCacheBustedUri = (imageUri: string) => {
    const separator = imageUri.includes('?') ? '&' : '?';

    return `${imageUri}${separator}v=${avatarVersion}`;
  };

  const handleViewPhoto = () => {
    if (uri) {
      setPhotoStep('view');
    }
  };

  /**
   * Pick a new avatar.
   */
  const handleChangePhoto = async () => {
    if (picking) {
      return;
    }

    setPicking(true);

    try {
      const file = await pickAvatar();

      if (file) {
        setSelectedAvatar(file);
        setPhotoStep('confirm');
      }
    } catch (error) {
      console.error('Failed to pick avatar:', error);
    } finally {
      setPicking(false);
    }
  };

  /**
   * Avatar press.
   */
  const handlePress = () => {
    if (onPress) {
      onPress();
      return;
    }

    if (!uri && !source && !enablePhotoActions) {
      return;
    }

    if (enablePhotoActions) {
      setPhotoStep('actions');
      return;
    }

    if (uri) {
      setPhotoStep('view');
    }
  };

  /**
   * Close photo modal.
   */
  const handleClosePhotoModal = () => {
    if (loading) {
      return;
    }

    setPhotoStep(null);
    setSelectedAvatar(null);
  };

  /**
   * Return to photo actions.
   */
  const handleBackToPhotoActions = () => {
    if (loading) {
      return;
    }

    setSelectedAvatar(null);

    if (enablePhotoActions) {
      setPhotoStep('actions');
    } else {
      setPhotoStep(null);
    }
  };

  /**
   * Upload and update profile avatar.
   */
  const handleConfirmAvatar = async () => {
    if (!selectedAvatar || loading) {
      return;
    }

    setLoading(true);

    try {
      // 1. Upload image.
      const uploadResult = await uploadSingleFiles({
        file: {
          uri: selectedAvatar.uri,
          name: selectedAvatar.name,
          type: selectedAvatar.type,
        },
      }).unwrap();

      const uploadedImageUrl = uploadResult.uploadSingleFiles.url;

      // 2. Update profile.
      await triggerUpdateProfileMutation({
        input: {
          avatarUrl: uploadedImageUrl,
        },
      }).unwrap();

      // 3. Refresh user information.
      await triggerMeQuery().unwrap();

      // 4. Force image refresh.
      setAvatarVersion(Date.now());

      // 5. Close modal.
      setSelectedAvatar(null);
      setPhotoStep(null);
    } catch (error) {
      console.error('Failed to upload avatar:', error);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Render avatar.
   */
  const imageUri = uri ? getCacheBustedUri(uri) : undefined;

  const avatar = (
    <View
      className={cn(
        'items-center justify-center overflow-hidden rounded-full bg-primary',
        avatarSize.container,
        className,
      )}
    >
      {imageUri || source ? (
        <Image
          key={imageUri ?? 'avatar-source'}
          source={imageUri ? { uri: imageUri } : source}
          className="h-full w-full"
          resizeMode="cover"
        />
      ) : (
        <AppText variant="md" className="text-on-primary-v2">
          {initials}
        </AppText>
      )}
    </View>
  );

  /**
   * Nothing interactive.
   */
  if (!onPress && !enablePhotoActions && !uri) {
    return avatar;
  }

  return (
    <>
      <AppPressable onPress={handlePress} {...props}>
        {avatar}
      </AppPressable>

      <AppPhotoModalShell
        visible={photoStep !== null}
        onClose={handleClosePhotoModal}
        closeDisabled={loading}
      >
        {photoStep === 'actions' && (
          <AppFileChooseContent
            onCancel={handleClosePhotoModal}
            onView={handleViewPhoto}
            onChange={handleChangePhoto}
            showView={!!uri}
          />
        )}

        {photoStep === 'view' && uri && (
          <AppImagePreviewContent
            uri={getCacheBustedUri(uri)}
            title="Profile Photo"
            message="View your profile picture"
            confirmText="OK"
            onCancel={handleClosePhotoModal}
            onConfirm={handleBackToPhotoActions}
          />
        )}

        {photoStep === 'confirm' && selectedAvatar && (
          <AppImagePreviewContent
            uri={selectedAvatar.uri}
            title="Profile Photo"
            message="Use this photo as your profile picture?"
            cancelText="Cancel"
            confirmText="Use Photo"
            onCancel={handleBackToPhotoActions}
            onConfirm={handleConfirmAvatar}
            loading={loading}
          />
        )}
      </AppPhotoModalShell>
    </>
  );
}
