import { CanActivate, ExecutionContext, Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../prisma.service';
import { segments } from '@services/shared';

@Injectable()
export class TenantGuard implements CanActivate {
  constructor(private readonly prismaService: PrismaService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const host = request.headers['x-tenant-host'] || request.headers['host'] || '';

    let tenant = null;

    // 1. Allow header/query overrides for testing and preview switching (very useful for developers)
    const segmentOverride = request.query['segment'] || request.headers['x-tenant-override'];

    if (segmentOverride && ['cleanops', 'tecnikops', 'kitops', 'medocup'].includes(segmentOverride)) {
      const config = segments[segmentOverride as keyof typeof segments];
      tenant = {
        id: `tenant_id_${segmentOverride}_demo`,
        name: `Empresa Demonstrativa ${config.name}`,
        domain: host,
        segment: segmentOverride,
        isActive: true,
        plan: 'business',
        schemaName: `tenant_${segmentOverride}_demo`,
      };
    } else {
      // 2. Fetch tenant metadata from the database (public schema)
      const globalDb = this.prismaService.getGlobalClient();
      try {
        tenant = await globalDb.tenant.findUnique({
          where: { domain: host },
        });
      } catch (e) {
        // Fallback for development if DB is not initialized yet
        console.warn('Database connection failed, falling back to segment detection based on host string.');
      }
    }

    // 3. Fallback logic for local development if not found in database
    if (!tenant) {
      if (host.includes('localhost') || host.includes('127.0.0.1')) {
        // Localhost default preview is CleanOps
        const config = segments['cleanops'];
        tenant = {
          id: `tenant_id_cleanops_demo`,
          name: `Empresa Demonstrativa ${config.name}`,
          domain: host,
          segment: 'cleanops',
          isActive: true,
          plan: 'business',
          schemaName: `tenant_cleanops_demo`,
        };
      } else {
        throw new BadRequestException(`Tenant for host '${host}' not registered.`);
      }
    }

    if (!tenant.isActive) {
      throw new BadRequestException('Tenant account is suspended.');
    }

    // Attach tenant details and client-specific Prisma DB connection to the request
    request.tenant = tenant;
    request.db = this.prismaService.getClient(tenant.schemaName);

    return true;
  }
}
export default TenantGuard;
