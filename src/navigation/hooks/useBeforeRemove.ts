import { NavigationAction, useNavigation } from '@react-navigation/native';
import { useEffect, useState } from 'react';

export const useBeforeRemove = () => {
  const navigation = useNavigation();
  const [pendingAction, setPendingAction] = useState<NavigationAction | null>(
    null,
  );

  const [showLeaveModal, setShowLeaveModal] = useState(false);

  useEffect(() => {
    return navigation.addListener('beforeRemove', e => {
      e.preventDefault();

      setPendingAction(e.data.action);
      setShowLeaveModal(true);
    });
  }, [navigation]);

  return {
    pendingAction,
    showLeaveModal,
    setPendingAction,
    setShowLeaveModal,
  };
};
