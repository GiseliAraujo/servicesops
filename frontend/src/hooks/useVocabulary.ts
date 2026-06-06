import { useTenant } from './useTenant';

export const useVocabulary = () => {
  const { config } = useTenant();
  return config?.vocabulary ?? null;
};
