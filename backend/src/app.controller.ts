import { Controller, Get, UseGuards } from '@nestjs/common';
import { AppService } from './app.service';
import { TenantGuard } from './common/guards/TenantGuard';
import { ModuleGuard } from './common/guards/ModuleGuard';
import { GetTenant, GetTenantDb } from './common/decorators/GetTenant';
import { RequireModule } from './common/decorators/RequireModule';

@Controller('api')
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('hello')
  getHello(): string {
    return this.appService.getHello();
  }

  // 1. Get current tenant details parsed by TenantGuard
  @Get('tenant/info')
  @UseGuards(TenantGuard)
  getTenantInfo(@GetTenant() tenant: any) {
    return {
      message: 'Tenant context parsed successfully.',
      tenant,
    };
  }

  // 2. Fetch records dynamically from the tenant's PostgreSQL schema
  @Get('records')
  @UseGuards(TenantGuard)
  async getRecords(@GetTenant() tenant: any, @GetTenantDb() db: any) {
    try {
      let data = [];
      if (tenant.segment === 'cleanops') {
        data = await db.schedule.findMany().catch(() => this.getMockSchedules());
      } else if (tenant.segment === 'tecnikops') {
        data = await db.serviceOrder.findMany().catch(() => this.getMockServiceOrders());
      } else if (tenant.segment === 'kitops') {
        data = await db.inventoryKit.findMany().catch(() => this.getMockInventoryKits());
      } else if (tenant.segment === 'medocup') {
        data = await db.occupationalExam.findMany().catch(() => this.getMockOccupationalExams());
      }
      return {
        tenantId: tenant.id,
        schemaName: tenant.schemaName,
        segment: tenant.segment,
        records: data,
      };
    } catch (e: any) {
      // Graceful fallback for demo purposes if DB is not spun up
      return {
        tenantId: tenant.id,
        schemaName: tenant.schemaName,
        segment: tenant.segment,
        warning: 'PostgreSQL database connection unavailable. Serving fallback mock records.',
        records: this.getFallbackMockData(tenant.segment),
      };
    }
  }

  // 3. Endpoint protected by a feature flag (Requires 'serviceOrders' module - TecnikOps)
  @Get('maintenance/orders')
  @UseGuards(TenantGuard, ModuleGuard)
  @RequireModule('serviceOrders')
  async getMaintenanceOrders(@GetTenantDb() db: any) {
    try {
      return await db.serviceOrder.findMany().catch(() => this.getMockServiceOrders());
    } catch (e) {
      return this.getMockServiceOrders();
    }
  }

  // 4. Endpoint protected by a feature flag (Requires 'occupationalExams' module - MedOcup)
  @Get('medical/exams')
  @UseGuards(TenantGuard, ModuleGuard)
  @RequireModule('occupationalExams')
  async getMedicalExams(@GetTenantDb() db: any) {
    try {
      return await db.occupationalExam.findMany().catch(() => this.getMockOccupationalExams());
    } catch (e) {
      return this.getMockOccupationalExams();
    }
  }

  // Fallback Mock Data Helpers
  private getFallbackMockData(segment: string) {
    if (segment === 'cleanops') return this.getMockSchedules();
    if (segment === 'tecnikops') return this.getMockServiceOrders();
    if (segment === 'kitops') return this.getMockInventoryKits();
    if (segment === 'medocup') return this.getMockOccupationalExams();
    return [];
  }

  private getMockSchedules() {
    return [
      { id: '1', clientName: 'Residencial Bela Vista', address: 'Av Paulista, 1000', serviceType: 'Limpeza Express', date: new Date(), status: 'PENDING' },
      { id: '2', clientName: 'Sede TechCorp', address: 'Rua Funchal, 200', serviceType: 'Limpeza Pós-Obra', date: new Date(), status: 'IN_PROGRESS' },
    ];
  }

  private getMockServiceOrders() {
    return [
      { id: '1', title: 'Manutenção Ar Condicionado', description: 'Filtro sujo e vazamento', assetName: 'Chiller Bloco B', priority: 'HIGH', status: 'OPEN' },
      { id: '2', title: 'Calibração de Sensor', description: 'Revisar calibração termopar', assetName: 'Forno Industrial #3', priority: 'MEDIUM', status: 'IN_PROGRESS' },
    ];
  }

  private getMockInventoryKits() {
    return [
      { id: '1', name: 'Kit Fixação Parafusos M8', skuCode: 'KIT-M8-FIX', quantity: 120, location: 'Bancada B4' },
      { id: '2', name: 'Kit Fiação Elétrica B', skuCode: 'KIT-ELEC-W2', quantity: 45, location: 'Linha 1' },
    ];
  }

  private getMockOccupationalExams() {
    return [
      { id: '1', employeeName: 'Carlos da Silva', examName: 'Audiometria Ocupacional', status: 'COMPLETED', result: 'APTO', scheduledFor: new Date() },
      { id: '2', employeeName: 'Ana Souza', examName: 'Exame de Acuidade Visual', status: 'SCHEDULED', result: null, scheduledFor: new Date() },
    ];
  }
}
export default AppController;
