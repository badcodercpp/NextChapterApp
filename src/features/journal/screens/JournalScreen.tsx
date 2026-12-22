import { AppAuthenticatedLayout, AppButton } from '@/components';
import { ChevronRight, Save } from 'lucide-react-native';
import {
  CreateJournalForm,
  JournalEmptyCard,
  JournalEntries,
  JournalPromptCard,
} from '../components';
import { usePreventBackNavigation, useScreenHeader } from '@/navigation/hooks';

import { JournalRoutes } from '@/features/journal/navigation';
import { MoodSelector } from '@/features/CommonFeature';
import React from 'react';
import { View } from 'react-native';
import { useJournalBootstrap } from '../hooks/useJournalBootstrap';

export function JournalScreen() {
  const { value, setValue, createJournal, creatingJournal } =
    useJournalBootstrap();

  useScreenHeader({
    backDisabled: creatingJournal,
  });

  usePreventBackNavigation(creatingJournal);

  return (
    <AppAuthenticatedLayout
      // uncomment this if bottom bar is hidden
      // noBottomPadding
      keyboard={false}
    >
      <View className="mt-2">
        <JournalEmptyCard />
      </View>
      <View className="mt-4">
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
        <JournalPromptCard lockExempt />
      </View>
      <View className="mt-4">
        <CreateJournalForm lockExempt />
      </View>
      <View className="mt-4">
        <AppButton
          title="Save Journal"
          size="lg"
          leftIcon={Save}
          fullWidth
          className="mb-0"
          onPress={createJournal}
          rightIcon={ChevronRight}
          loading={creatingJournal}
          disabled={creatingJournal}
        />
      </View>
      <View>
        <JournalEntries origin={JournalRoutes.CreateJournal} lockExempt />
      </View>
    </AppAuthenticatedLayout>
  );
}
