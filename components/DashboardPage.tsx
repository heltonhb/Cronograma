
import React, { useMemo } from 'react';
import { Card, CardBody, CardHeader, StatCard } from './common';
import { Activity } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// Custom Tooltip Component to avoid rendering issues with React 19
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="p-2 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg">
        <p className="label text-sm text-gray-700 dark:text-gray-300">{`${label}`}</p>
        <p className="intro text-sm font-semibold text-blue-600 dark:text-blue-400">{`Taxa de Conclusão: ${payload[0].value}%`}</p>
      </div>
    );
  }
  return null;
};

interface DashboardPageProps {
  activities: Activity[];
  scheduleHistory: Record<string, Activity[]>;
}

interface TodayActivityItemProps {
  activity: Activity;
}

// FIX: Change to React.FC to correctly type as a component, resolving `key` prop error.
const TodayActivityItem: React.FC<TodayActivityItemProps> = ({ activity }) => {
    const statusClasses: Record<string, string> = {
        concluido: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
        em_andamento: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
        nao_iniciado: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300',
        pausado: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300',
        cancelado: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300',
    };
    return (
        <div className="flex items-center gap-4 p-3 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
            <div className="text-xl" style={{color: activity.cor}}>{activity.icone}</div>
            <div className="flex-1">
                <p className="font-semibold text-gray-800 dark:text-gray-200">{activity.nome}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">{activity.horario_inicio} - {activity.horario_fim}</p>
            </div>
            <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${statusClasses[activity.status]}`}>
              {activity.status.replace('_', ' ')}
            </span>
        </div>
    );
}

const DashboardPage = ({ activities, scheduleHistory }: DashboardPageProps) => {
    const stats = useMemo(() => {
        const completed = activities.filter(a => a.status === 'concluido').length;
        const contacted = activities.reduce((sum, a) => sum + (a.leads_contatados || 0), 0);
        const visits = activities.reduce((sum, a) => sum + (a.visitas_realizadas || 0), 0);
        const totalMetas = activities.reduce((sum, a) => sum + (a.meta_leads || 0) + (a.meta_visitas || 0), 0);
        const totalRealizados = contacted + visits;
        const efficiency = totalMetas > 0 ? `${Math.round((totalRealizados / totalMetas) * 100)}%` : '0%';
        return { completed, contacted, visits, efficiency };
    }, [activities]);

    const sortedActivities = useMemo(() => {
        return [...activities].sort((a, b) => a.horario_inicio.localeCompare(b.horario_inicio));
    }, [activities]);
    
    const weeklyChartData = useMemo(() => {
      const data = [];
      for (let i = 6; i >= 0; i--) {
        const d = new Date();
        d.setDate(d.getDate() - i);
        const dateKey = d.toISOString().split('T')[0];
        const dayActivities = scheduleHistory[dateKey] || (i === 0 ? activities : []);
        
        const completed = dayActivities.filter(a => a.status === 'concluido').length;
        const total = dayActivities.length;
        const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;
        
        data.push({
          name: i === 0 ? 'Hoje' : d.toLocaleDateString('pt-BR', { weekday: 'short'}).split('.')[0].replace(/^\w/, (c) => c.toUpperCase()),
          completionRate: completionRate,
        });
      }
      return data;
    }, [scheduleHistory, activities]);

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard icon="fa-check-circle" label="Atividades Concluídas" value={stats.completed} color="green" />
                <StatCard icon="fa-phone" label="Leads Contatados" value={stats.contacted} color="blue" />
                <StatCard icon="fa-building" label="Visitas Realizadas" value={stats.visits} color="purple" />
                <StatCard icon="fa-bullseye" label="Eficiência da Meta" value={stats.efficiency} color="yellow" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="lg:col-span-2">
                    <CardHeader>
                        <h3 className="text-lg font-semibold text-gray-800 dark:text-white">Desempenho Semanal</h3>
                    </CardHeader>
                    <CardBody>
                        <ResponsiveContainer width="100%" height={300}>
                            <BarChart data={weeklyChartData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} className="stroke-gray-200 dark:stroke-gray-700" />
                                <XAxis dataKey="name" tick={{ fill: 'currentColor' }} className="text-gray-500 dark:text-gray-400 text-xs" />
                                <YAxis unit="%" tick={{ fill: 'currentColor' }} className="text-gray-500 dark:text-gray-400 text-xs" />
                                <Tooltip
                                    content={<CustomTooltip />}
                                    cursor={{fill: 'rgba(66, 133, 244, 0.1)'}}
                                />
                                <Bar dataKey="completionRate" name="Taxa de Conclusão" fill="#4285F4" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </CardBody>
                </Card>

                <Card>
                    <CardHeader>
                        <h3 className="text-lg font-semibold text-gray-800 dark:text-white">Atividades de Hoje</h3>
                    </CardHeader>
                    <CardBody className="max-h-[300px] overflow-y-auto space-y-2">
                        {sortedActivities.length > 0 ? sortedActivities.map(act => (
                            <TodayActivityItem key={act.id} activity={act} />
                        )) : (
                            <div className="text-center py-10">
                                <i className="fas fa-calendar-check fa-2x text-gray-400 mb-2"></i>
                                <p className="text-gray-500 dark:text-gray-400">Nenhuma atividade agendada para hoje.</p>
                            </div>
                        )}
                    </CardBody>
                </Card>
            </div>
        </div>
    );
};

export default DashboardPage;
