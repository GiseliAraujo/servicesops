import type { NextApiRequest, NextApiResponse } from 'next';
import { segments, SegmentType, Tenant, SegmentConfig } from '@services/shared';

interface ConfigResponse {
  tenant: Tenant;
  config: SegmentConfig;
}

interface ErrorResponse {
  error: string;
}

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<ConfigResponse | ErrorResponse>
) {
  try {
    const { host, segment: querySegment } = req.query;
    
    // Resolve host string
    const hostStr = Array.isArray(host) ? host[0] : (host as string) || req.headers.host || '';
    
    // Resolve segment
    let segment: SegmentType = 'cleanops'; // Default fallback
    
    // Check for cookie override from owner panel
    const cookieHeader = req.headers.cookie || '';
    const cookieMatch = cookieHeader.match(/tenant-segment-override=([^;]+)/);
    const cookieSegment = cookieMatch ? cookieMatch[1] : null;

    if (cookieSegment && typeof cookieSegment === 'string' && ['cleanops', 'tecnikops', 'kitops', 'medocup'].includes(cookieSegment)) {
      segment = cookieSegment as SegmentType;
    } else if (querySegment && typeof querySegment === 'string' && ['cleanops', 'tecnikops', 'kitops', 'medocup'].includes(querySegment)) {
      segment = querySegment as SegmentType;
    } else {
      const normalizedHost = hostStr.toLowerCase();
      if (normalizedHost.includes('tecnikops') || normalizedHost.includes('manutencao')) {
        segment = 'tecnikops';
      } else if (normalizedHost.includes('kitops') || normalizedHost.includes('producao')) {
        segment = 'kitops';
      } else if (normalizedHost.includes('medocup') || normalizedHost.includes('medicina')) {
        segment = 'medocup';
      } else if (normalizedHost.includes('cleanops') || normalizedHost.includes('limpeza')) {
        segment = 'cleanops';
      }
    }

    // Retrieve segment configurations
    const segmentConfig = segments[segment];
    if (!segmentConfig) {
      return res.status(404).json({ error: `Segment config for '${segment}' not found.` });
    }

    // Mock tenant data as if fetched from the public database schema
    const mockTenant: Tenant = {
      id: `tenant_id_${segment}_demo`,
      name: `Empresa Demonstrativa ${segmentConfig.name}`,
      domain: hostStr || segmentConfig.defaultDomain,
      segment: segment,
      isActive: true,
      plan: 'business',
    };

    return res.status(200).json({
      tenant: mockTenant,
      config: segmentConfig,
    });
  } catch (err: any) {
    return res.status(500).json({ error: err.message || 'Internal Server Error' });
  }
}
