import { SetMetadata } from '@nestjs/common';

/**
 * Decorator to enforce that a specific module must be enabled for the tenant segment
 * to access a controller route.
 * Usage: @RequireModule('calendar')
 */
export const RequireModule = (moduleName: string) => SetMetadata('requiredModule', moduleName);
