import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class TenantService {
  constructor(private prisma: PrismaService) {}

  async createTenant(data: { name: string; domain: string; segment: string; schemaName: string }) {
    const client = this.prisma.getGlobalClient();
    return client.tenant.create({
      data: {
        ...data,
        plan: 'business',
        isActive: true,
      },
    });
  }

  async getTenants() {
    const client = this.prisma.getGlobalClient();
    return client.tenant.findMany();
  }

  async getTenantByDomain(domain: string) {
    const client = this.prisma.getGlobalClient();
    return client.tenant.findUnique({
      where: { domain },
    });
  }
}
