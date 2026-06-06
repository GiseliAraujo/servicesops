import { Controller, Get, Post, Body, Query } from '@nestjs/common';
import { TenantService } from './tenant.service';

@Controller('api/tenants')
export class TenantController {
  constructor(private readonly tenantService: TenantService) {}

  @Post()
  async createTenant(@Body() body: { name: string; domain: string; segment: string; schemaName: string }) {
    return this.tenantService.createTenant(body);
  }

  @Get()
  async getTenants() {
    return this.tenantService.getTenants();
  }

  @Get('resolve')
  async resolveTenant(@Query('domain') domain: string) {
    return this.tenantService.getTenantByDomain(domain);
  }
}
