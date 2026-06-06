import { VocabularyConfig, SegmentType } from '../types';

export const vocabulary: Record<SegmentType, VocabularyConfig> = {
  cleanops: {
    workforce: 'Diarista/Profissional',
    order: 'Agendamento de Limpeza',
    orderPlural: 'Agendamentos',
    customer: 'Residência/Empresa',
    service: 'Tipo de Limpeza',
    location: 'Endereço de Atendimento',
  },
  tecnikops: {
    workforce: 'Técnico de Manutenção',
    order: 'Ordem de Serviço',
    orderPlural: 'Ordens de Serviço (OS)',
    customer: 'Ativo/Equipamento',
    service: 'Procedimento Técnico',
    location: 'Ponto de Manutenção',
  },
  kitops: {
    workforce: 'Operador de Linha',
    order: 'Ordem de Produção',
    orderPlural: 'Ordens de Produção',
    customer: 'Almoxarifado/Cliente',
    service: 'Composição de Kit',
    location: 'Bancada/Linha de Montagem',
  },
  medocup: {
    workforce: 'Médico Examinador',
    order: 'Guia de Exame Ocupacional',
    orderPlural: 'Guias de Exames',
    customer: 'Empresa Contratante',
    service: 'Exame Clínico (ASO)',
    location: 'Posto Clínico / Credenciada',
  },
};
