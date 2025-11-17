
export type Status = 'nao_iniciado' | 'em_andamento' | 'concluido' | 'pausado' | 'cancelado';
export type Priority = 'Alta' | 'Média' | 'Baixa';
export type ActivityType = 'Obrigatória' | 'Opcional' | 'Flexível';
export type ScriptType = 'geral' | 'dor' | 'ganho';
export type Page = 'dashboard' | 'cronograma' | 'templates' | 'leads' | 'scripts' | 'relatorios' | 'configuracoes';
export type LeadStatus = 'New' | 'Contacted' | 'Qualified' | 'Proposal' | 'Lost' | 'Won';

export interface Lead {
  id: number;
  name: string;
  company: string;
  email: string;
  phone: string;
  status: LeadStatus;
  lastContact: string; // ISO date string
}

export interface Activity {
  id: number;
  nome: string;
  horario_inicio: string;
  horario_fim: string;
  descricao: string;
  cor: string;
  icone: string;
  status: Status;
  leads_contatados: number;
  visitas_realizadas: number;
  agendamentos_feitos: number;
  meta_leads: number;
  meta_visitas: number;
  observacoes: string;
  categoria: string;
  prioridade: Priority;
  tipo: ActivityType;
  duracao: number;
  participantes: string[];
  notificationSent?: boolean;
}

export interface TemplateActivity {
  nome: string;
  horario_inicio: string;
  horario_fim: string;
  categoria: string;
  icone: string;
  cor: string;
}

export interface Template {
  id: number;
  nome: string;
  descricao: string;
  atividades: TemplateActivity[];
}

export interface Script {
  id: number;
  title: string;
  content: string;
  type: ScriptType;
}

export interface ScriptPhase {
  phase: string;
  objective: string;
  scripts: Script[];
}

export interface GeneratedScript {
  title: string;
  content: string;
}

export interface DailyLog {
  leads_novos: number;
  ligacoes: number;
  agendamentos: number;
  visitas: number;
  matriculas: number;
  leads_negativados: number;
  observacoes: string;
}

export interface AppData {
  activeTemplateName: string;
  scheduleStatusFilter: Status | 'all';
  colaboradores: string[];
  blocos_atividades: Activity[];
  templates: Template[];
  custom_templates: Template[];
  script_phases: ScriptPhase[];
  dailyLogs: Record<string, DailyLog>;
  scheduleHistory: Record<string, Activity[]>;
  leads: Lead[];
}