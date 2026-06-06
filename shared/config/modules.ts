import { ModulesConfig, SegmentType } from '../types';

export const modules: Record<SegmentType, ModulesConfig> = {
  cleanops: {
    crm: true,
    calendar: true,
    financial: true,
    gpsTracking: true,
    serviceOrders: false,
    inventoryKits: false,
    occupationalExams: false,
    reports: true,
  },
  tecnikops: {
    crm: true,
    calendar: true,
    financial: true,
    gpsTracking: false,
    serviceOrders: true,
    inventoryKits: false,
    occupationalExams: false,
    reports: true,
  },
  kitops: {
    crm: true,
    calendar: false,
    financial: true,
    gpsTracking: false,
    serviceOrders: false,
    inventoryKits: true,
    occupationalExams: false,
    reports: true,
  },
  medocup: {
    crm: true,
    calendar: true,
    financial: true,
    gpsTracking: false,
    serviceOrders: false,
    inventoryKits: false,
    occupationalExams: true,
    reports: true,
  },
};
