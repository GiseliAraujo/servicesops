import { CanActivate, ExecutionContext, Injectable, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { segments } from '@services/shared';

@Injectable()
export class ModuleGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    // Read the required module name set by the @RequireModule() decorator
    const requiredModule = this.reflector.get<string>('requiredModule', context.getHandler());
    if (!requiredModule) {
      return true;
    }

    const request = context.switchToHttp().getRequest();
    const tenant = request.tenant;

    if (!tenant) {
      // TenantGuard must be executed before ModuleGuard
      throw new ForbiddenException('Tenant identification context is missing.');
    }

    // Lookup feature flags for the tenant segment
    const segmentConfig = segments[tenant.segment as keyof typeof segments];
    if (!segmentConfig) {
      throw new ForbiddenException(`Segmento '${tenant.segment}' não configurado no Config Layer.`);
    }

    const isModuleActive = segmentConfig.modules[requiredModule as keyof typeof segmentConfig.modules];

    if (!isModuleActive) {
      throw new ForbiddenException(
        `Acesso negado: o módulo '${requiredModule}' não está ativo para o produto ${segmentConfig.name}.`
      );
    }

    return true;
  }
}
export default ModuleGuard;
