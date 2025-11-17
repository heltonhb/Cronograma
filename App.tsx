import React, { useState } from 'react';
import { Page, Activity, Lead, ScriptPhase, Template } from './types';
import DashboardPage from './components/DashboardPage';
import SchedulePage from './components/SchedulePage';
import TemplatesPage from './components/TemplatesPage';
import LeadsPage from './components/LeadsPage';
import ScriptsPage from './components/ScriptsPage';
import ReportsPage from './components/ReportsPage';
import { SettingsPage } from './components/MorePages';
import { Toast } from './components/common';

// Mock data for initial state
const initialActivities: Activity[] = [
    { id: 1, nome: "Organização e Planejamento", horario_inicio: "09:00", horario_fim: "09:30", descricao: "Café & CRM, análise de tarefas, revisão de leads", cor: "#4285f4", icone: "📋", status: "concluido", leads_contatados: 0, visitas_realizadas: 0, agendamentos_feitos: 0, meta_leads: 0, meta_visitas: 0, observacoes: "CRM atualizado, 5 novos leads identificados", categoria: "Preparação", prioridade: "Alta", tipo: "Obrigatória", duracao: 30, participantes: ["Daniele"]},
    { id: 2, nome: "Contato com Leads Quentes", horario_inicio: "09:30", horario_fim: "11:00", descricao: "Ataque aos novos leads, follow-up de visitas recentes", cor: "#ea4335", icone: "📞", status: "concluido", leads_contatados: 6, visitas_realizadas: 0, agendamentos_feitos: 3, meta_leads: 8, meta_visitas: 0, observacoes: "3 visitas agendadas para próxima semana", categoria: "Prospecção", prioridade: "Alta", tipo: "Obrigatória", duracao: 90 , participantes: ["Daniele"]},
    { id: 5, nome: "Atendimento Receptivo", horario_inicio: "13:00", horario_fim: "14:00", descricao: "Portas abertas, atendimento telefone/WhatsApp, suporte alunos", cor: "#ff6b35", icone: "📱", status: "em_andamento", leads_contatados: 2, visitas_realizadas: 0, agendamentos_feitos: 1, meta_leads: 3, meta_visitas: 0, observacoes: "2 ligações recebidas, 1 agendamento feito", categoria: "Atendimento", prioridade: "Média", tipo: "Flexível", duracao: 60 , participantes: ["Daniele"]},
    { id: 7, nome: "Reativação e Oportunidades", horario_inicio: "16:30", horario_fim: "17:30", descricao: "Leads esquecidos, busca por indicações", cor: "#7209b7", icone: "🎯", status: "nao_iniciado", leads_contatados: 0, visitas_realizadas: 0, agendamentos_feitos: 0, meta_leads: 4, meta_visitas: 0, observacoes: "", categoria: "Reativação", prioridade: "Média", tipo: "Opcional", duracao: 60 , participantes: ["Daniele"]},
];

const initialTemplates: Template[] = [
    {
        id: 1,
        nome: "Rotina Padrão",
        descricao: "Um dia balanceado com prospecção, atendimento e planejamento.",
        atividades: [
            { nome: "Organização e Planejamento", horario_inicio: "09:00", horario_fim: "09:30", categoria: "Preparação", icone: "📋", cor: "#4285f4" },
            { nome: "Contato com Leads Quentes", horario_inicio: "09:30", horario_fim: "11:00", categoria: "Prospecção", icone: "📞", cor: "#ea4335" },
            { nome: "Almoço", horario_inicio: "12:00", horario_fim: "13:00", categoria: "Intervalo", icone: "🍔", cor: "#34a853" },
            { nome: "Atendimento Receptivo", horario_inicio: "13:00", horario_fim: "14:00", categoria: "Atendimento", icone: "📱", cor: "#ff6b35" },
            { nome: "Follow-up e E-mails", horario_inicio: "14:00", horario_fim: "15:00", categoria: "Administrativo", icone: "📧", cor: "#fbbc05" },
            { nome: "Reativação e Oportunidades", horario_inicio: "16:30", horario_fim: "17:30", categoria: "Reativação", icone: "🎯", cor: "#7209b7" },
        ]
    },
    {
        id: 2,
        nome: "Foco em Prospecção",
        descricao: "Um dia agressivo focado em gerar novos leads e oportunidades.",
        atividades: [
            { nome: "Planejamento de Prospecção", horario_inicio: "09:00", horario_fim: "09:30", categoria: "Preparação", icone: "🗺️", cor: "#4285f4" },
            { nome: "Cold Calling Bloco 1", horario_inicio: "09:30", horario_fim: "11:30", categoria: "Prospecção", icone: "☎️", cor: "#ea4335" },
            { nome: "Almoço", horario_inicio: "12:00", horario_fim: "13:00", categoria: "Intervalo", icone: "🍔", cor: "#34a853" },
            { nome: "Follow-up de E-mails", horario_inicio: "13:30", horario_fim: "15:00", categoria: "Prospecção", icone: "📧", cor: "#fbbc05" },
            { nome: "Cold Calling Bloco 2", horario_inicio: "15:00", horario_fim: "17:00", categoria: "Prospecção", icone: "☎️", cor: "#ea4335" },
        ]
    }
];

const initialLeads: Lead[] = [
    { id: 1, name: "Alice Johnson", company: "Innovate Inc.", email: "alice.j@innovate.com", phone: "555-0101", status: "Qualified", lastContact: "2024-05-20T10:00:00Z" },
    { id: 2, name: "Bob Williams", company: "Data Systems", email: "bob.w@datasys.co", phone: "555-0102", status: "Proposal", lastContact: "2024-05-22T14:30:00Z" },
    { id: 3, name: "Charlie Brown", company: "Creative LLC", email: "charlie@creative.dev", phone: "555-0103", status: "New", lastContact: "2024-05-23T11:00:00Z" },
    { id: 4, name: "Diana Prince", company: "Solutions Co.", email: "diana.p@solutions.com", phone: "555-0104", status: "Contacted", lastContact: "2024-05-21T09:15:00Z" },
    { id: 5, name: "Ethan Hunt", company: "Global Tech", email: "ethan.h@globaltech.net", phone: "555-0105", status: "Lost", lastContact: "2024-05-18T16:45:00Z" },
    { id: 6, name: "Fiona Glenanne", company: "SecureNet", email: "fiona.g@secure.net", phone: "555-0106", status: "Won", lastContact: "2024-05-19T12:00:00Z" },
];

const initialScriptPhases: ScriptPhase[] = [
  {
    phase: "Opening",
    objective: "Capture attention, build rapport, and set the agenda for the call.",
    scripts: [
      { id: 1, title: "Standard Introduction", content: "Hi [Prospect Name], this is [Your Name] from [Your Company]. I know you're busy, so I'll be brief. The reason for my call is to discuss how we help companies like yours overcome [Common Pain Point]. Do you have 30 seconds to hear how we do that?", type: 'geral' },
      { id: 2, title: "Referral Opening", content: "Hi [Prospect Name], [Referral Name] suggested I give you a call. They mentioned you were looking for solutions to [Specific Problem], and I wanted to share how we've helped others in your situation.", type: 'geral' },
    ]
  },
  {
    phase: "Discovery & Qualification",
    objective: "Understand the prospect's needs, challenges, and determine if they are a good fit.",
    scripts: [
      { id: 3, title: "Uncovering Pain Points", content: "What's the biggest challenge you're currently facing with [Area of Business]?\nHow has that impacted your team/revenue?\nWhat have you tried in the past to solve this?", type: 'dor' },
      { id: 4, title: "Identifying Gains", content: "If you could wave a magic wand and improve one thing about [Area of Business], what would it be?\nWhat would achieving that goal mean for your company?\nHow are you currently measuring success in this area?", type: 'ganho' }
    ]
  },
  {
    phase: "Closing & Next Steps",
    objective: "Summarize value, handle objections, and secure a clear next step.",
    scripts: [
      { id: 5, title: "Trial Close Question", content: "Based on what we've discussed, do you feel our solution could help you solve [Problem] and achieve [Goal]?", type: 'geral' },
      { id: 6, title: "Handling 'Too Expensive' Objection", content: "I understand that budget is a key consideration. Can we explore the return on investment you could expect? Many of our clients see a positive ROI within [Timeframe] by saving money on [X] and increasing revenue from [Y].", type: 'dor' },
    ]
  }
];

interface SidebarLinkProps {
  page: Page;
  label: string;
  icon: string;
  activePage: Page;
  setActivePage: (page: Page) => void;
}

const SidebarLink = ({ page, label, icon, activePage, setActivePage }: SidebarLinkProps) => {
  const isActive = activePage === page;
  return (
    <li>
      <a
        href="#"
        onClick={(e) => {
          e.preventDefault();
          setActivePage(page);
        }}
        className={`flex items-center p-3 text-base font-normal rounded-lg transition duration-75 group ${
          isActive
            ? 'bg-blue-100 text-blue-700 dark:bg-gray-700 dark:text-white'
            : 'text-gray-900 hover:bg-gray-100 dark:text-white dark:hover:bg-gray-700'
        }`}
      >
        <i className={`w-6 h-6 text-center ${icon} ${isActive ? 'text-blue-700 dark:text-white' : 'text-gray-500 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-white'}`}></i>
        <span className="ml-3">{label}</span>
      </a>
    </li>
  );
};

interface ToastState {
  message: string;
  type: 'success' | 'error' | 'info';
}

export default function App() {
  const [activePage, setActivePage] = useState<Page>('templates');
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [activities, setActivities] = useState(initialActivities);
  const [leads, setLeads] = useState(initialLeads);
  const [scriptPhases, setScriptPhases] = useState(initialScriptPhases);
  const [templates, setTemplates] = useState(initialTemplates);
  const [activeTemplateName, setActiveTemplateName] = useState('Rotina Padrão');
  const [scheduleHistory, setScheduleHistory] = useState({}); // Empty for now
  const [toast, setToast] = useState<ToastState | null>(null);

  const showToast = (message: string, type: ToastState['type']) => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000); // Auto-hide after 3 seconds
  };

  const handleUpdateActivity = (updatedActivity: Activity) => {
    setActivities(prevActivities => 
        prevActivities.map(act => act.id === updatedActivity.id ? updatedActivity : act)
    );
  };

  const handleSaveLead = (leadToSave: Omit<Lead, 'id'> | Lead) => {
    if ('id' in leadToSave) {
        // Update existing lead
        setLeads(prevLeads => prevLeads.map(l => l.id === leadToSave.id ? {...l, ...leadToSave, lastContact: new Date().toISOString() } : l));
        showToast(`Lead '${leadToSave.name}' atualizado com sucesso!`, 'success');
    } else {
        // Add new lead
        const newLead: Lead = {
            ...leadToSave,
            id: Date.now(), // simple ID generation
            lastContact: new Date().toISOString(),
        };
        setLeads(prevLeads => [newLead, ...prevLeads].sort((a,b) => a.name.localeCompare(b.name)));
        showToast(`Lead '${newLead.name}' criado com sucesso!`, 'success');
    }
  };

  const handleApplyTemplate = (template: Template) => {
    const newActivities: Activity[] = template.atividades.map((ta, index) => {
        const start = new Date(`1970-01-01T${ta.horario_inicio}:00`);
        const end = new Date(`1970-01-01T${ta.horario_fim}:00`);
        const duration = (end.getTime() - start.getTime()) / (1000 * 60);

        return {
            id: Date.now() + index,
            nome: ta.nome,
            horario_inicio: ta.horario_inicio,
            horario_fim: ta.horario_fim,
            descricao: `Atividade do template '${template.nome}'.`,
            cor: ta.cor,
            icone: ta.icone,
            status: 'nao_iniciado',
            leads_contatados: 0,
            visitas_realizadas: 0,
            agendamentos_feitos: 0,
            meta_leads: 5,
            meta_visitas: 2,
            observacoes: "",
            categoria: ta.categoria,
            prioridade: 'Média',
            tipo: 'Obrigatória',
            duracao: duration > 0 ? duration : 0,
            participantes: ["Daniele"]
        };
    });

    setActivities(newActivities);
    setActiveTemplateName(template.nome);
    showToast(`Modelo '${template.nome}' aplicado com sucesso!`, 'success');
    setActivePage('cronograma'); // Switch to schedule page after applying
  };
  
    const handleSaveTemplate = (templateToSave: Template | Omit<Template, 'id'>) => {
        if ('id' in templateToSave) {
            // Update
            setTemplates(prev => prev.map(t => t.id === templateToSave.id ? templateToSave : t));
            showToast(`Modelo '${templateToSave.nome}' atualizado!`, 'success');
        } else {
            // Create
            const newTemplate: Template = {
                ...templateToSave,
                id: Date.now(), // simple ID
            };
            setTemplates(prev => [...prev, newTemplate]);
            showToast(`Modelo '${newTemplate.nome}' criado!`, 'success');
        }
    };

    const handleDeleteTemplate = (templateId: number) => {
        // Prevent deleting the active template if it's the last one, or handle active state change
        const templateToDelete = templates.find(t => t.id === templateId);
        if (templateToDelete && templateToDelete.nome === activeTemplateName) {
            const nextTemplate = templates.find(t => t.id !== templateId);
            if(nextTemplate) {
                 setActiveTemplateName(nextTemplate.nome);
            } else {
                 // Or clear activities if no templates are left
                 setActivities([]);
                 setActiveTemplateName('');
            }
        }
        setTemplates(prev => prev.filter(t => t.id !== templateId));
        showToast('Modelo excluído com sucesso.', 'info');
    };

  const renderPage = () => {
    switch (activePage) {
      case 'dashboard':
        return <DashboardPage activities={activities} scheduleHistory={scheduleHistory} />;
      case 'cronograma':
        return <SchedulePage activities={activities} onUpdateActivity={handleUpdateActivity} />;
      case 'templates':
        return <TemplatesPage 
                    templates={templates} 
                    activeTemplateName={activeTemplateName} 
                    onApplyTemplate={handleApplyTemplate}
                    onSaveTemplate={handleSaveTemplate}
                    onDeleteTemplate={handleDeleteTemplate}
                />;
      case 'leads':
        return <LeadsPage leads={leads} onSaveLead={handleSaveLead} />;
      case 'scripts':
        return <ScriptsPage scriptPhases={scriptPhases} />;
      case 'relatorios':
        return <ReportsPage activities={activities} leads={leads} />;
      case 'configuracoes':
        return <SettingsPage />;
      default:
        return <DashboardPage activities={activities} scheduleHistory={scheduleHistory} />;
    }
  };

  return (
    <div>
       {toast && (
        <div className="fixed top-20 right-4 z-[100]">
           <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />
        </div>
      )}
      <nav className="fixed top-0 z-50 w-full bg-white border-b border-gray-200 dark:bg-gray-800 dark:border-gray-700">
        <div className="px-3 py-3 lg:px-5 lg:pl-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center justify-start rtl:justify-end">
              <button onClick={() => setSidebarOpen(!isSidebarOpen)} type="button" className="inline-flex items-center p-2 text-sm text-gray-500 rounded-lg sm:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600">
                <span className="sr-only">Open sidebar</span>
                <i className="fas fa-bars w-6 h-6"></i>
              </button>
              <a href="#" className="flex ms-2 md:me-24 items-center">
                <i className="fas fa-calendar-alt h-8 me-3 text-blue-600 fa-2x"></i>
                <span className="self-center text-xl font-semibold sm:text-2xl whitespace-nowrap dark:text-white">Sales Hub</span>
              </a>
            </div>
             <div className="text-sm font-medium text-gray-500 dark:text-gray-400">{new Date().toLocaleDateString('pt-BR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</div>
          </div>
        </div>
      </nav>

      <aside id="logo-sidebar" className={`fixed top-0 left-0 z-40 w-64 h-screen pt-20 transition-transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} bg-white border-r border-gray-200 sm:translate-x-0 dark:bg-gray-800 dark:border-gray-700`} aria-label="Sidebar">
        <div className="h-full px-3 pb-4 overflow-y-auto bg-white dark:bg-gray-800">
          <ul className="space-y-2 font-medium">
            <SidebarLink page="dashboard" label="Painel" icon="fas fa-tachometer-alt" activePage={activePage} setActivePage={setActivePage} />
            <SidebarLink page="cronograma" label="Cronograma" icon="fas fa-clock" activePage={activePage} setActivePage={setActivePage} />
            <SidebarLink page="templates" label="Modelos" icon="fas fa-clipboard-list" activePage={activePage} setActivePage={setActivePage} />
            <SidebarLink page="leads" label="Leads" icon="fas fa-users" activePage={activePage} setActivePage={setActivePage} />
            <SidebarLink page="scripts" label="Roteiros" icon="fas fa-file-alt" activePage={activePage} setActivePage={setActivePage} />
            <SidebarLink page="relatorios" label="Relatórios" icon="fas fa-chart-pie" activePage={activePage} setActivePage={setActivePage} />
            <SidebarLink page="configuracoes" label="Configurações" icon="fas fa-cog" activePage={activePage} setActivePage={setActivePage} />
          </ul>
        </div>
      </aside>

      <main className="p-4 sm:ml-64">
        <div className="p-4 mt-14">
            {renderPage()}
        </div>
      </main>
    </div>
  );
}