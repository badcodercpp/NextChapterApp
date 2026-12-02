import { NetworkContext } from './NetworkProvider';
import { useContext } from 'react';

export function useNetwork() {
  const context = useContext(NetworkContext);

  if (!context) {
    throw new Error('useNetwork must be used within NetworkProvider');
  }

  return context;
}
