import {
  DeleteAccountActions,
  DeleteAccountConfirmation,
  DeletionSummaryCard,
} from '../components';
import React, { useState } from 'react';

import { AppAuthenticatedLayout } from '@/components';
import { ProfileNavigationProp } from '@/features/Profile/navigation/types';
import { View } from 'react-native';
import { selectMe } from '@/state/selectors';
import { toHttpsURL } from '@/utils';
import { useNavigation } from '@react-navigation/native';
import { useSelector } from 'react-redux';

export function DeleteProfileScreen() {
  const navigation = useNavigation<ProfileNavigationProp>();
  const { data: me } = useSelector(selectMe);
  const [confirmationText, setConfirmationText] = useState('');
  const joinedYear = me?.createdAt
    ? new Date(String(me.createdAt)).getFullYear()
    : NaN;

  return (
    <AppAuthenticatedLayout
      noBottomPadding
      backgroundClassName="bg-background-v2"
    >
      <View className="mt-2">
        <DeleteAccountConfirmation
          name={me?.displayName ?? ''}
          email={me?.email ?? ''}
          memberSince={Number.isNaN(joinedYear) ? undefined : `${joinedYear}`}
          avatarUri={toHttpsURL(me?.avatarUrl) ?? undefined}
        />
      </View>
      <View className="mt-4">
        <DeletionSummaryCard />
      </View>
      
      <View className="mb-6 mt-4">
        <DeleteAccountActions
          confirmationText={confirmationText}
          onConfirmationTextChange={setConfirmationText}
          onDelete={() => {
            // Delete account API
          }}
          onKeepAccount={() => navigation.goBack()}
        />
      </View>
    </AppAuthenticatedLayout>
  );
}
