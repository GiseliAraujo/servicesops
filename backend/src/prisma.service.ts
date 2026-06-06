import { Injectable, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService implements OnModuleDestroy {
  // Cache of active tenant Prisma Clients: schemaName -> PrismaClient
  private clients = new Map<string, PrismaClient>();
  private globalClient: PrismaClient;

  constructor() {
    // Global client uses default environment settings
    this.globalClient = new PrismaClient();
  }

  /**
   * Returns a PrismaClient instance pointing to a specific tenant's schema.
   * Leverages PostgreSQL's connection-level configuration parameter `search_path`
   * to lookup tenant-specific tables in the tenant schema and fallback to `public`.
   * Swaps environment variables synchronously during constructor execution.
   */
  getClient(schemaName: string): PrismaClient {
    if (!schemaName || schemaName === 'public') {
      return this.globalClient;
    }

    if (!this.clients.has(schemaName)) {
      const baseUrl = process.env.DATABASE_URL || 'postgresql://platform_admin:platform_secure_pass_2026@localhost:5432/platform_production';
      
      // PostgreSQL connection string parameter to set the search path dynamically
      const separator = baseUrl.includes('?') ? '&' : '?';
      const tenantUrl = `${baseUrl}${separator}options=-c%20search_path%3D${schemaName},public`;

      // Synchronously swap the DATABASE_URL environment variable for client construction.
      // Since JavaScript is single-threaded and no asynchronous operations happen here,
      // this is 100% thread-safe and prevents concurrent request overrides.
      const originalEnvUrl = process.env.DATABASE_URL;
      process.env.DATABASE_URL = tenantUrl;
      
      const client = new PrismaClient();

      // Restore the original environment variable state
      if (originalEnvUrl !== undefined) {
        process.env.DATABASE_URL = originalEnvUrl;
      } else {
        delete process.env.DATABASE_URL;
      }

      this.clients.set(schemaName, client);
    }

    return this.clients.get(schemaName)!;
  }

  /**
   * Returns the global PrismaClient connected to the 'public' schema
   */
  getGlobalClient(): PrismaClient {
    return this.globalClient;
  }

  async onModuleDestroy() {
    await this.globalClient.$disconnect();
    for (const client of this.clients.values()) {
      await client.$disconnect();
    }
  }
}
export default PrismaService;
