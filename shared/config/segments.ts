import { SegmentConfig, SegmentType } from '../types';
import { themes } from './themes';
import { vocabulary } from './vocabulary';
import { modules } from './modules';

export const segments: Record<SegmentType, SegmentConfig> = {
  cleanops: {
    id: 'cleanops',
    name: 'CleanOps',
    tagline: 'Gestão de Serviços de Limpeza e Conservação',
    defaultDomain: 'cleanops.com.br',
    theme: themes.cleanops,
    vocabulary: vocabulary.cleanops,
    modules: modules.cleanops,
  },
  tecnikops: {
    id: 'tecnikops',
    name: 'TecnikOps',
    tagline: 'Gestão de Ordens de Serviço e Manutenção Preventiva',
    defaultDomain: 'tecnikops.com.br',
    theme: themes.tecnikops,
    vocabulary: vocabulary.tecnikops,
    modules: modules.tecnikops,
  },
  kitops: {
    id: 'kitops',
    name: 'KitOps',
    tagline: 'Rastreabilidade e Montagem de Kits de Produção',
    defaultDomain: 'kitops.com.br',
    theme: themes.kitops,
    vocabulary: vocabulary.kitops,
    modules: modules.kitops,
  },
  medocup: {
    id: 'medocup',
    name: 'MedOcup',
    tagline: 'Saúde Ocupacional e Gestão de ASO em Larga Escala',
    defaultDomain: 'medocup.com.br',
    theme: themes.medocup,
    vocabulary: vocabulary.medocup,
    modules: modules.medocup,
  },
};
