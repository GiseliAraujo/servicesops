import { createContext } from 'react';
import { TenantContextState } from '@services/shared';

export const TenantContext = createContext<TenantContextState | undefined>(undefined);
