export type SegmentType = 'cleanops' | 'tecnikops' | 'kitops' | 'medocup';

export interface ThemeConfig {
  primaryColor: string;      // Primary brand color (Hex or HSL)
  secondaryColor: string;    // Secondary brand color
  backgroundColor: string;   // Page background color
  textColor: string;         // Default text color
  sidebarBg: string;         // Sidebar background
  sidebarText: string;       // Sidebar text color
  logoUrl: string;           // Path or URL to logo image
  fontFamily: string;        // Web font to load (e.g., 'Inter', 'Outfit', etc.)
  borderRadius: string;      // Button/Card borders (e.g. '8px', '16px')
}

export interface VocabularyConfig {
  workforce: string;         // e.g., Professional, Técnico, Operador, Médico
  order: string;             // e.g., Agendamento, Ordem de Serviço, Ordem de Produção, Guia de Exame
  orderPlural: string;
  customer: string;          // e.g., Cliente, Ativo, Almoxarifado, Empresa
  service: string;           // e.g., Limpeza, Manutenção, Montagem de Kit, Consulta/Exame
  location: string;          // e.g., Residência, Equipamento, Posto de Trabalho, Clínica
}

export interface ModulesConfig {
  crm: boolean;
  calendar: boolean;
  financial: boolean;
  gpsTracking: boolean;      // CleanOps specific
  serviceOrders: boolean;    // TecnikOps specific
  inventoryKits: boolean;    // KitOps specific
  occupationalExams: boolean;// MedOcup specific
  reports: boolean;
}

export interface SegmentConfig {
  id: SegmentType;
  name: string;
  tagline: string;
  defaultDomain: string;
  theme: ThemeConfig;
  vocabulary: VocabularyConfig;
  modules: ModulesConfig;
}

export interface Tenant {
  id: string;
  name: string;
  domain: string;
  segment: SegmentType;
  isActive: boolean;
  plan: 'basic' | 'business' | 'enterprise';
}

export interface TenantContextState {
  tenant: Tenant | null;
  config: SegmentConfig | null;
  isLoading: boolean;
  error: string | null;
}
