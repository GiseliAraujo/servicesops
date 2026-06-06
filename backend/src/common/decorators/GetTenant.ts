import { createParamDecorator, ExecutionContext } from '@nestjs/common';

/**
 * Parameter decorator to inject the active Tenant metadata in controller handlers.
 * Usage: @GetTenant() tenant: Tenant, or @GetTenant('id') tenantId: string
 */
export const GetTenant = createParamDecorator(
  (data: string | undefined, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    const tenant = request.tenant;
    return data ? tenant?.[data] : tenant;
  },
);

/**
 * Parameter decorator to inject the active Tenant's specific PrismaClient.
 * Usage: @GetTenantDb() db: PrismaClient
 */
export const GetTenantDb = createParamDecorator(
  (data: unknown, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    return request.db;
  },
);
