import { useTenant } from './useTenant';

export const useTheme = () => {
  const { config } = useTenant();
  return config?.theme ?? null;
};
