import { FieldValues, useFormContext } from 'react-hook-form';
import { Modal, Pressable, ScrollView, Text, View } from 'react-native';
import React, { useEffect, useState } from 'react';

export function GlobalFormDebugger() {
  const [visible, setVisible] = useState(false);
  const [formSnapshot, setFormSnapshot] = useState<any>(null);

  const { subscribe, getValues, formState } = useFormContext<FieldValues>();

  useEffect(() => {
    const updateSnapshot = () => {
      setFormSnapshot({
        values: getValues(),
        errors: formState.errors,
        isDirty: formState.isDirty,
        isValid: formState.isValid,
        isSubmitting: formState.isSubmitting,
        isSubmitted: formState.isSubmitted,
        submitCount: formState.submitCount,
        dirtyFields: formState.dirtyFields,
        touchedFields: formState.touchedFields,
      });
    };

    updateSnapshot();

    const unsubscribe = subscribe({
      formState: {
        values: true,
        errors: true,
        isDirty: true,
        isValid: true,
        isSubmitted: true,
        submitCount: true,
      },
      callback: ({ values }) => {
        setFormSnapshot((previous: any) => ({
          ...previous,
          values,
        }));
      },
    });

    return unsubscribe;
  }, [
    subscribe,
    getValues,
    formState.errors,
    formState.isDirty,
    formState.isValid,
    formState.isSubmitting,
    formState.isSubmitted,
    formState.submitCount,
    formState.dirtyFields,
    formState.touchedFields,
  ]);

  if (!__DEV__) {
    return null;
  }

  return (
    <>
      <Pressable
        onPress={() => setVisible(true)}
        className="absolute bottom-8 right-5 z-50 h-14 w-14 items-center justify-center rounded-full bg-card border border-border"
        // eslint-disable-next-line react-native/no-inline-styles
        style={{ elevation: 12 }}
      >
        <Text className="font-bold text-xs text-primary">FORM</Text>
      </Pressable>

      <Modal
        visible={visible}
        animationType="slide"
        onRequestClose={() => setVisible(false)}
      >
        <View className="flex-1 bg-background">
          <View className="flex-row justify-between border-b border-border p-4">
            <Text className="font-bold text-lg text-text">Form DevTools</Text>

            <Pressable onPress={() => setVisible(false)}>
              <Text className="text-primary">Close</Text>
            </Pressable>
          </View>

          <ScrollView className="p-4">
            <Text className="mb-2 font-bold text-text">Current Form State</Text>

            <Text className="font-normal text-xs text-text-secondary">
              {JSON.stringify(formSnapshot, null, 2)}
            </Text>
          </ScrollView>
        </View>
      </Modal>
    </>
  );
}
