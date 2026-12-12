import AsyncStorage from '@react-native-async-storage/async-storage';
import { TutorialProgress } from '../types/tutorial.types';

const STORAGE_KEY = '@khudse/tutorial-progress';

export const tutorialStorage = {
  async getAll(): Promise<TutorialProgress[]> {
    try {
      const value = await AsyncStorage.getItem(STORAGE_KEY);
      return value ? JSON.parse(value) : [];
    } catch {
      return [];
    }
  },

  async get(tutorialId: string) {
    const progress = await this.getAll();
    return progress.find(item => item.tutorialId === tutorialId);
  },

  async save(progress: TutorialProgress) {
    const all = await this.getAll();

    const updated = [
      ...all.filter(item => item.tutorialId !== progress.tutorialId),
      progress,
    ];

    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  },
};
