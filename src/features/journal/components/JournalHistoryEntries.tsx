import { AppContentLoader, AppEmptyState, AppIcon } from '@/components';
import { BookOpen } from 'lucide-react-native';
import { JournalEntryCard } from './JournalEntryCard';
import { JournalRoutes } from '@/features/journal/navigation';
import React from 'react';
import { View } from 'react-native';
import { selectMyJournalEntries } from '@/state/selectors/api/myJournalEntries';
import { useSelector } from 'react-redux';

interface JournalHistoryEntriesProps {
  origin: keyof typeof JournalRoutes;
  lockExempt?: boolean;
}

export function JournalHistoryEntries({
  origin,
  lockExempt,
}: JournalHistoryEntriesProps) {
  const { data: recentJournalEntries, loading } = useSelector(
    selectMyJournalEntries,
  );

  return (
    <View className="">
      {/* Header */}

      {/* Entries */}
      {loading ? (
        <>
          <AppContentLoader />
          <AppContentLoader />
          <AppContentLoader />
        </>
      ) : recentJournalEntries?.length === 0 ? (
        <AppEmptyState
          className="mt-16"
          title="No journals created"
          description="Entries you write will show up here."
          titleClassName="text-lg font-semibold text-text-v2"
          descriptionClassName="text-sm text-text-muted-v2"
          illustration={
            <View className="h-20 w-20 items-center justify-center rounded-3xl border border-primary-v2/30 bg-primary-v2/10">
              <AppIcon icon={BookOpen} size={36} className="text-link-v2" />
            </View>
          }
        />
      ) : (
        <>
          {recentJournalEntries?.map(entry => (
            <JournalEntryCard
              key={entry.id}
              entry={entry}
              origin={origin}
              lockExempt={lockExempt}
            />
          ))}
        </>
      )}
    </View>
  );
}
