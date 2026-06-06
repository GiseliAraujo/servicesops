import { useTenant } from './useTenant';

export const useModules = () => {
  const { config } = useTenant();
  return config?.modules ?? null;
};
