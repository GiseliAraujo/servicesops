import { ThemeConfig, SegmentType } from '../types';

export const themes: Record<SegmentType, ThemeConfig> = {
  cleanops: {
    primaryColor: '#0d9488', // Teal
    secondaryColor: '#14b8a6', // Light Teal
    backgroundColor: '#f8fafc',
    textColor: '#0f172a',
    sidebarBg: '#115e59', // Very dark teal
    sidebarText: '#f0fdfa',
    logoUrl: '/logos/cleanops.png',
    fontFamily: "'Inter', sans-serif",
    borderRadius: '12px',
  },
  tecnikops: {
    primaryColor: '#ea580c', // Bright orange
    secondaryColor: '#f97316', // Light orange
    backgroundColor: '#fafafa',
    textColor: '#18181b',
    sidebarBg: '#27272a', // Zinc gray
    sidebarText: '#fafafa',
    logoUrl: '/logos/tecnikops.png',
    fontFamily: "'Outfit', sans-serif",
    borderRadius: '8px',
  },
  kitops: {
    primaryColor: '#6366f1', // Indigo
    secondaryColor: '#8b5cf6', // Violet
    backgroundColor: '#f8fafc',
    textColor: '#1e1b4b',
    sidebarBg: '#1e1b4b', // Deep indigo
    sidebarText: '#f5f3ff',
    logoUrl: '/logos/kitops.png',
    fontFamily: "'Plus Jakarta Sans', sans-serif",
    borderRadius: '16px',
  },
  medocup: {
    primaryColor: '#0284c7', // Sky Blue
    secondaryColor: '#0ea5e9', // Light sky blue
    backgroundColor: '#f8fafc',
    textColor: '#0f172a',
    sidebarBg: '#0f172a', // Dark slate
    sidebarText: '#f0f9ff',
    logoUrl: '/logos/medocup.png',
    fontFamily: "'Roboto', sans-serif",
    borderRadius: '6px',
  },
};
