
import React, { useState, useMemo, useEffect } from 'react';
import { Lead, LeadStatus } from '../types';
import { Card, CardBody, CardHeader, Modal } from './common';

const statusColors: Record<LeadStatus, string> = {
    'New': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
    'Contacted': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
    'Qualified': 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-300',
    'Proposal': 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300',
    'Won': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
    'Lost': 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300',
};

const leadStatuses: LeadStatus[] = ['New', 'Contacted', 'Qualified', 'Proposal', 'Won', 'Lost'];

interface LeadFormModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (lead: Omit<Lead, 'id'> | Lead) => void;
    lead: Lead | null;
}

const LeadFormModal = ({ isOpen, onClose, onSave, lead }: LeadFormModalProps) => {
    const [formData, setFormData] = useState<Omit<Lead, 'id' | 'lastContact'>>({
        name: '', company: '', email: '', phone: '', status: 'New',
    });

    useEffect(() => {
        if (isOpen) {
            if (lead) {
                setFormData({
                    name: lead.name,
                    company: lead.company,
                    email: lead.email,
                    phone: lead.phone,
                    status: lead.status,
                });
            } else {
                setFormData({ name: '', company: '', email: '', phone: '', status: 'New' });
            }
        }
    }, [lead, isOpen]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const leadData = lead ? { ...formData, id: lead.id, lastContact: lead.lastContact } : { ...formData, lastContact: new Date().toISOString() };
        onSave(leadData);
        onClose();
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title={lead ? 'Editar Lead' : 'Criar Novo Lead'}>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Nome Completo</label>
                    <input type="text" name="name" id="name" value={formData.name} onChange={handleChange} required className="w-full bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
                </div>
                <div>
                    <label htmlFor="company" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Empresa</label>
                    <input type="text" name="company" id="company" value={formData.company} onChange={handleChange} required className="w-full bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
                </div>
                 <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email</label>
                    <input type="email" name="email" id="email" value={formData.email} onChange={handleChange} required className="w-full bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
                </div>
                 <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Telefone</label>
                    <input type="tel" name="phone" id="phone" value={formData.phone} onChange={handleChange} required className="w-full bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
                </div>
                <div>
                    <label htmlFor="status" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Status</label>
                    <select name="status" id="status" value={formData.status} onChange={handleChange} className="w-full bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:text-white">
                        {leadStatuses.map(status => <option key={status} value={status}>{status}</option>)}
                    </select>
                </div>
                <div className="flex justify-end gap-3 pt-4">
                     <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 dark:bg-gray-600 dark:text-gray-200 dark:hover:bg-gray-500">Cancelar</button>
                     <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">{lead ? 'Salvar Alterações' : 'Criar Lead'}</button>
                </div>
            </form>
        </Modal>
    );
};

interface LeadRowProps {
    lead: Lead;
    onEdit: (lead: Lead) => void;
}

// FIX: Change to React.FC to correctly type as a component, resolving `key` prop error.
const LeadRow: React.FC<LeadRowProps> = ({ lead, onEdit }) => {
    return (
        <tr className="hover:bg-gray-50 dark:hover:bg-gray-700">
            <td className="p-4 whitespace-nowrap">
                <div className="font-semibold text-gray-800 dark:text-white">{lead.name}</div>
                <div className="text-sm text-gray-500 dark:text-gray-400">{lead.company}</div>
            </td>
            <td className="p-4 whitespace-nowrap">
                <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${statusColors[lead.status]}`}>
                    {lead.status}
                </span>
            </td>
            <td className="p-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">
                <div>{lead.email}</div>
                <div>{lead.phone}</div>
            </td>
            <td className="p-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                {new Date(lead.lastContact).toLocaleDateString()}
            </td>
            <td className="p-4 whitespace-nowrap text-right">
                <button onClick={() => onEdit(lead)} className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300">
                    <i className="fas fa-pencil-alt"></i>
                </button>
            </td>
        </tr>
    )
}

interface FilterTabProps {
    label: string;
    value: LeadStatus | 'All';
    activeFilter: LeadStatus | 'All';
    count: number;
    onClick: (value: LeadStatus | 'All') => void;
}

// FIX: Change to React.FC to correctly type as a component, resolving `key` prop error.
const FilterTab: React.FC<FilterTabProps> = ({ label, value, activeFilter, count, onClick }) => {
    const isActive = activeFilter === value;
    return (
         <button 
            onClick={() => onClick(value)}
            className={`px-4 py-2 text-sm font-medium rounded-t-lg border-b-2 transition-colors ${
                isActive
                ? 'border-blue-600 text-blue-600 dark:text-blue-400'
                : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'
            }`}
        >
            {label} <span className={`ml-1 px-2 py-0.5 rounded-full text-xs ${isActive ? 'bg-blue-100 text-blue-600 dark:bg-blue-900/50 dark:text-blue-300' : 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300'}`}>{count}</span>
        </button>
    );
}

interface LeadsPageProps {
    leads: Lead[];
    onSaveLead: (lead: Omit<Lead, 'id'> | Lead) => void;
}

const LeadsPage = ({ leads, onSaveLead }: LeadsPageProps) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
    const [filter, setFilter] = useState<LeadStatus | 'All'>('All');
    
    const handleOpenModal = (lead: Lead | null) => {
        setSelectedLead(lead);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setSelectedLead(null);
    };

    const filteredLeads = useMemo(() => {
        if (filter === 'All') return leads;
        return leads.filter(lead => lead.status === filter);
    }, [leads, filter]);
    
    const leadCounts = useMemo(() => {
        const counts: Record<LeadStatus | 'All', number> = { 'All': leads.length, 'New': 0, 'Contacted': 0, 'Qualified': 0, 'Proposal': 0, 'Won': 0, 'Lost': 0 };
        leads.forEach(lead => { counts[lead.status]++; });
        return counts;
    }, [leads]);

    return (
        <>
            <Card>
                <CardHeader className="flex justify-between items-center">
                    <h2 className="text-xl font-bold text-gray-800 dark:text-white">Gerenciar Leads</h2>
                    <button onClick={() => handleOpenModal(null)} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-semibold">
                        <i className="fas fa-plus mr-2"></i>Novo Lead
                    </button>
                </CardHeader>
                
                <div className="border-b border-gray-200 dark:border-gray-700 px-4">
                    <div className="flex items-center -mb-px">
                        <FilterTab label="Todos" value="All" activeFilter={filter} count={leadCounts['All']} onClick={setFilter} />
                        {leadStatuses.map(status => (
                            <FilterTab key={status} label={status} value={status} activeFilter={filter} count={leadCounts[status]} onClick={setFilter} />
                        ))}
                    </div>
                </div>

                <CardBody className="p-0">
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
                            <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                                <tr>
                                    <th scope="col" className="p-4">Nome</th>
                                    <th scope="col" className="p-4">Status</th>
                                    <th scope="col" className="p-4">Contato</th>
                                    <th scope="col" className="p-4">Último Contato</th>
                                    <th scope="col" className="p-4"></th>
                                </tr>
                            </thead>
                            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                                {filteredLeads.map(lead => <LeadRow key={lead.id} lead={lead} onEdit={handleOpenModal} />)}
                            </tbody>
                        </table>
                        {filteredLeads.length === 0 && (
                            <div className="text-center py-10">
                                <i className="fas fa-users-slash fa-2x text-gray-400 mb-2"></i>
                                <p className="text-gray-500 dark:text-gray-400">Nenhum lead encontrado para este filtro.</p>
                            </div>
                        )}
                    </div>
                </CardBody>
            </Card>
            <LeadFormModal isOpen={isModalOpen} onClose={handleCloseModal} onSave={onSaveLead} lead={selectedLead} />
        </>
    );
};

export default LeadsPage;
