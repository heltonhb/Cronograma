
import React, { useMemo } from 'react';
import { Card, CardBody, CardHeader, StatCard } from './common';
import { Activity, Lead, LeadStatus } from '../types';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

interface ReportsPageProps {
  activities: Activity[];
  leads: Lead[];
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="p-2 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg">
        <p className="label text-sm text-gray-700 dark:text-gray-300 font-semibold">{`${label}`}</p>
        {payload.map((pld: any, index: number) => (
            <p key={index} style={{ color: pld.color || pld.fill }} className="text-sm">{`${pld.name}: ${pld.value}${pld.dataKey === 'value' ? ' min' : ''}`}</p>
        ))}
      </div>
    );
  }
  return null;
};

const ReportsPage = ({ activities, leads }: ReportsPageProps) => {
    const overallStats = useMemo(() => {
        const totalLeads = leads.length;
        const wonLeads = leads.filter(l => l.status === 'Won').length;
        const conversionRate = totalLeads > 0 ? `${Math.round((wonLeads / totalLeads) * 100)}%` : '0%';
        return { totalLeads, conversionRate, wonLeads };
    }, [leads]);

    const activityDistribution = useMemo(() => {
        const distribution: Record<string, number> = {};
        activities.forEach(activity => {
            const category = activity.categoria || 'Uncategorized';
            distribution[category] = (distribution[category] || 0) + activity.duracao;
        });
        return Object.entries(distribution).map(([name, value]) => ({ name, value }));
    }, [activities]);

    const leadFunnelData = useMemo(() => {
        const funnel: Record<LeadStatus, number> = { 'New': 0, 'Contacted': 0, 'Qualified': 0, 'Proposal': 0, 'Won': 0, 'Lost': 0 };
        leads.forEach(lead => { funnel[lead.status]++; });
        const funnelOrder: LeadStatus[] = ['New', 'Contacted', 'Qualified', 'Proposal', 'Won', 'Lost'];
        return funnelOrder.map(status => ({ name: status, count: funnel[status] }));
    }, [leads]);
    
    const PIE_COLORS = ['#4285F4', '#EA4335', '#FBBC05', '#34A853', '#7209B7', '#FF6B35'];

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-800 dark:text-white">Relatórios de Desempenho</h1>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                 <StatCard icon="fa-users" label="Total de Leads" value={overallStats.totalLeads} color="blue" />
                 <StatCard icon="fa-trophy" label="Negócios Ganhos" value={overallStats.wonLeads} color="green" />
                 <StatCard icon="fa-chart-line" label="Taxa de Conversão" value={overallStats.conversionRate} color="purple" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                <Card className="lg:col-span-2">
                    <CardHeader><h3 className="text-lg font-semibold text-gray-800 dark:text-white">Distribuição de Atividades (por tempo)</h3></CardHeader>
                    <CardBody>
                        <ResponsiveContainer width="100%" height={300}>
                            <PieChart>
                                <Pie data={activityDistribution} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} labelLine={false}>
                                    {activityDistribution.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip content={<CustomTooltip />} />
                                <Legend wrapperStyle={{fontSize: "14px"}} />
                            </PieChart>
                        </ResponsiveContainer>
                    </CardBody>
                </Card>

                <Card className="lg:col-span-3">
                    <CardHeader><h3 className="text-lg font-semibold text-gray-800 dark:text-white">Status do Funil de Leads</h3></CardHeader>
                    <CardBody>
                         <ResponsiveContainer width="100%" height={300}>
                            <BarChart data={leadFunnelData} layout="vertical" margin={{ top: 5, right: 20, left: 30, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" horizontal={false} className="stroke-gray-200 dark:stroke-gray-700" />
                                <XAxis type="number" tick={{ fill: 'currentColor' }} className="text-gray-500 dark:text-gray-400 text-xs" allowDecimals={false} />
                                <YAxis type="category" dataKey="name" tick={{ fill: 'currentColor' }} className="text-gray-500 dark:text-gray-400 text-xs" width={80} />
                                <Tooltip content={<CustomTooltip />} cursor={{fill: 'rgba(66, 133, 244, 0.1)'}} />
                                <Bar dataKey="count" name="Leads" fill="#4285F4" radius={[0, 4, 4, 0]} barSize={20}>
                                  {leadFunnelData.map((entry, index) => (
                                      <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                                  ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </CardBody>
                </Card>
            </div>
        </div>
    );
};

export default ReportsPage;
