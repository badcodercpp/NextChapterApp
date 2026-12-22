import { AppAuthenticatedLayout, AppButton } from '@/components';
import { ChevronRight, Save } from 'lucide-react-native';
import { usePreventBackNavigation, useScreenHeader } from '@/navigation/hooks';

import { CreateJournalForm } from '../components';
import { MoodSelector } from '@/features/CommonFeature';
import React from 'react';
import { View } from 'react-native';
import { useEditJournalBootstrap } from '../hooks/useEditJournalBootstrap';

export function EditJournalScreen() {
  const { value, setValue, editJournal, editingJournal } =
    useEditJournalBootstrap();

  useScreenHeader({
    backDisabled: editingJournal,
  });

  usePreventBackNavigation(editingJournal);

  return (
    <AppAuthenticatedLayout
      keyboard={false}
      // uncomment this if bottom bar is hidden
      // noBottomPadding
    >
      <View className="mt-2">
        <MoodSelector
          variant="journal"
          value={value}
          setValue={setValue}
          title="Your current mood"
          subtitle="How are you feeling now?"
          selectionMode="single"
          lockExempt
        />
      </View>
      <View className="mt-4">
        <CreateJournalForm lockExempt />
      </View>
      <View className="mt-4">
        <AppButton
          title="Update Journal"
          size="lg"
          leftIcon={Save}
          fullWidth
          className="mb-0"
          onPress={editJournal}
          rightIcon={ChevronRight}
          loading={editingJournal}
          disabled={editingJournal}
        />
      </View>
    </AppAuthenticatedLayout>
  );
}
