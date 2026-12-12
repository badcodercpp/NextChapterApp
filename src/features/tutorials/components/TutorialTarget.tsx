import React, { useCallback, useEffect, useRef } from 'react';

import type { TutorialRect } from '../types/tutorial.types';
import { View } from 'react-native';
import { useTutorial } from '../hooks/useTutorial';

interface TutorialTargetProps {
  id: string;
  children: React.ReactNode;
}

export function TutorialTarget({ id, children }: TutorialTargetProps) {
  const ref = useRef<View>(null);

  const { registerTarget } = useTutorial();

  const measure = useCallback(
    () =>
      new Promise<TutorialRect | null>(resolve => {
        if (!ref.current) {
          resolve(null);
          return;
        }

        ref.current.measureInWindow((x, y, width, height) => {
          if (!width || !height) {
            resolve(null);
            return;
          }

          resolve({
            x,
            y,
            width,
            height,
          });
        });
      }),
    [],
  );

  useEffect(() => {
    return registerTarget(id, measure);
  }, [id, measure, registerTarget]);

  return (
    <View ref={ref} collapsable={false} className="">
      {children}
    </View>
  );
}
