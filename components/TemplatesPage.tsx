import React, { useState, useEffect } from 'react';
import { Template, TemplateActivity } from '../types';
import { Card, CardBody, CardHeader, Modal } from './common';

interface TemplatesPageProps {
    templates: Template[];
    activeTemplateName: string;
    onApplyTemplate: (template: Template) => void;
    onSaveTemplate: (template: Template | Omit<Template, 'id'>) => void;
    onDeleteTemplate: (templateId: number) => void;
}

interface TemplateActivityItemProps {
    activity: TemplateActivity;
}

const TemplateActivityItem: React.FC<TemplateActivityItemProps> = ({ activity }) => {
    return (
        <div className="flex items-start gap-3">
            <div className="flex flex-col items-center">
                <p className="font-mono text-xs text-gray-500 dark:text-gray-400">{activity.horario_inicio}</p>
                 <div className="h-full w-px bg-gray-200 dark:bg-gray-700 my-1"></div>
            </div>
            <div className="flex-grow flex items-center gap-3 bg-gray-50 dark:bg-gray-800/50 p-3 rounded-lg">
                <div className="text-2xl" style={{color: activity.cor}}>{activity.icone}</div>
                <div>
                    <p className="font-semibold text-sm text-gray-800 dark:text-gray-200">{activity.nome}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{activity.categoria}</p>
                </div>
            </div>
        </div>
    );
}

//--- Modal Form Component ---//
interface TemplateFormModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (template: Template | Omit<Template, 'id'>) => void;
    template: Template | null;
}

const emptyTemplate: Omit<Template, 'id'> = {
    nome: '',
    descricao: '',
    atividades: [],
};

const emptyActivity: TemplateActivity = {
    nome: '',
    horario_inicio: '09:00',
    horario_fim: '10:00',
    categoria: 'Nova Categoria',
    icone: '📝',
    cor: '#4285f4'
};

const TemplateFormModal = ({ isOpen, onClose, onSave, template }: TemplateFormModalProps) => {
    const [formData, setFormData] = useState<Template | Omit<Template, 'id'>>(
        template ? JSON.parse(JSON.stringify(template)) : emptyTemplate
    );

    useEffect(() => {
        setFormData(template ? JSON.parse(JSON.stringify(template)) : emptyTemplate);
    }, [template, isOpen]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleActivityChange = (index: number, field: keyof TemplateActivity, value: string) => {
        setFormData(prev => {
            const newActivities = [...prev.atividades];
            newActivities[index] = { ...newActivities[index], [field]: value };
            return { ...prev, atividades: newActivities };
        });
    };

    const handleAddActivity = () => {
        setFormData(prev => ({
            ...prev,
            atividades: [...prev.atividades, { ...emptyActivity }]
        }));
    };

    const handleRemoveActivity = (index: number) => {
        setFormData(prev => ({
            ...prev,
            atividades: prev.atividades.filter((_, i) => i !== index)
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(formData);
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title={template ? 'Editar Modelo' : 'Criar Novo Modelo'} size="lg">
            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-4">
                    <div>
                        <label htmlFor="nome" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Nome do Modelo</label>
                        <input type="text" name="nome" id="nome" value={formData.nome} onChange={handleChange} required className="w-full bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
                    </div>
                    <div>
                        <label htmlFor="descricao" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Descrição</label>
                        <textarea name="descricao" id="descricao" value={formData.descricao} onChange={handleChange} required rows={2} className="w-full bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:text-white"></textarea>
                    </div>
                </div>

                <div>
                    <h4 className="text-md font-semibold text-gray-800 dark:text-white mb-2">Atividades</h4>
                    <div className="space-y-4 max-h-64 overflow-y-auto p-2 border-y border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50 rounded-md">
                        {formData.atividades.length > 0 ? formData.atividades.map((activity, index) => (
                            <div key={index} className="p-3 bg-white dark:bg-gray-800 rounded-lg grid grid-cols-1 md:grid-cols-2 gap-4 relative shadow-sm border border-gray-200 dark:border-gray-700">
                                <button type="button" onClick={() => handleRemoveActivity(index)} className="absolute top-2 right-2 text-gray-400 hover:text-red-500 dark:hover:text-red-400 w-6 h-6 flex items-center justify-center bg-gray-100 dark:bg-gray-700 rounded-full">
                                    <i className="fas fa-times text-xs"></i>
                                </button>
                                <div className="md:col-span-2">
                                    <label className="text-xs text-gray-500 dark:text-gray-400">Nome da Atividade</label>
                                    <input type="text" value={activity.nome} onChange={e => handleActivityChange(index, 'nome', e.target.value)} required className="w-full text-sm p-1.5 rounded-md bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600" />
                                </div>
                                <div>
                                    <label className="text-xs text-gray-500 dark:text-gray-400">Categoria</label>
                                    <input type="text" value={activity.categoria} onChange={e => handleActivityChange(index, 'categoria', e.target.value)} required className="w-full text-sm p-1.5 rounded-md bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600" />
                                </div>
                                <div className="grid grid-cols-2 gap-2">
                                    <div>
                                        <label className="text-xs text-gray-500 dark:text-gray-400">Início</label>
                                        <input type="time" value={activity.horario_inicio} onChange={e => handleActivityChange(index, 'horario_inicio', e.target.value)} required className="w-full text-sm p-1.5 rounded-md bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600" />
                                    </div>
                                    <div>
                                        <label className="text-xs text-gray-500 dark:text-gray-400">Fim</label>
                                        <input type="time" value={activity.horario_fim} onChange={e => handleActivityChange(index, 'horario_fim', e.target.value)} required className="w-full text-sm p-1.5 rounded-md bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600" />
                                    </div>
                                </div>
                                 <div className="grid grid-cols-2 gap-2 items-center">
                                     <div>
                                        <label className="text-xs text-gray-500 dark:text-gray-400">Ícone (emoji)</label>
                                        <input type="text" value={activity.icone} onChange={e => handleActivityChange(index, 'icone', e.target.value)} required className="w-full text-sm p-1.5 rounded-md bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600" />
                                    </div>
                                     <div className="flex items-center gap-2">
                                        <label className="text-xs text-gray-500 dark:text-gray-400 mt-4">Cor</label>
                                        <input type="color" value={activity.cor} onChange={e => handleActivityChange(index, 'cor', e.target.value)} required className="w-full p-0 h-8 rounded-md bg-gray-50 dark:bg-gray-700 border-none cursor-pointer" />
                                    </div>
                                </div>
                            </div>
                        )) : (
                            <p className="text-center text-sm text-gray-500 dark:text-gray-400 py-4">Nenhuma atividade adicionada.</p>
                        )}
                    </div>
                    <button type="button" onClick={handleAddActivity} className="mt-2 w-full text-sm text-blue-600 dark:text-blue-400 font-semibold hover:bg-blue-50 dark:hover:bg-blue-900/50 p-2 rounded-lg border border-dashed border-blue-400 dark:border-blue-700">
                        <i className="fas fa-plus mr-2"></i>Adicionar Atividade
                    </button>
                </div>

                <div className="flex justify-end gap-3 pt-4">
                     <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 dark:bg-gray-600 dark:text-gray-200 dark:hover:bg-gray-500">Cancelar</button>
                     <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">Salvar Modelo</button>
                </div>
            </form>
        </Modal>
    );
};

//--- Main Page Component ---//
const TemplatesPage = ({ templates, activeTemplateName, onApplyTemplate, onSaveTemplate, onDeleteTemplate }: TemplatesPageProps) => {
    const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(
        templates.find(t => t.nome === activeTemplateName) || templates[0] || null
    );
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingTemplate, setEditingTemplate] = useState<Template | null>(null);

    useEffect(() => {
        // Ensure a template is selected if available
        if (!selectedTemplate && templates.length > 0) {
            setSelectedTemplate(templates[0]);
        }
        // If the selected template was deleted, clear selection
        if (selectedTemplate && !templates.find(t => t.id === selectedTemplate.id)) {
            setSelectedTemplate(templates[0] || null);
        }
    }, [templates, selectedTemplate]);


    const handleOpenModal = (template: Template | null) => {
        setEditingTemplate(template);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setEditingTemplate(null);
    };
    
    const handleSave = (templateData: Template | Omit<Template, 'id'>) => {
        onSaveTemplate(templateData);
        if ('id' in templateData && (!selectedTemplate || templateData.id === selectedTemplate.id)) {
            setSelectedTemplate(templateData);
        }
        handleCloseModal();
    };

    const handleDelete = (templateId: number) => {
        if (window.confirm('Tem certeza de que deseja excluir este modelo? A ação não pode ser desfeita.')) {
            onDeleteTemplate(templateId);
        }
    };

    const handleApplyClick = () => {
        if (selectedTemplate) {
            onApplyTemplate(selectedTemplate);
        }
    };

    return (
        <>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="lg:col-span-1">
                    <CardHeader className="flex justify-between items-center">
                        <h2 className="text-lg font-semibold text-gray-800 dark:text-white">Modelos Disponíveis</h2>
                        <button onClick={() => handleOpenModal(null)} className="text-sm font-semibold text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 flex items-center gap-1">
                            <i className="fas fa-plus"></i> Novo
                        </button>
                    </CardHeader>
                    <CardBody>
                        {templates.length > 0 ? (
                            <ul className="space-y-1">
                                {templates.map(template => (
                                    <li key={template.id} className="group">
                                        <div 
                                            onClick={() => setSelectedTemplate(template)}
                                            className={`w-full text-left p-3 rounded-lg transition-colors cursor-pointer flex justify-between items-center ${
                                                selectedTemplate?.id === template.id 
                                                    ? 'bg-blue-100 dark:bg-blue-900/50' 
                                                    : 'hover:bg-gray-100 dark:hover:bg-gray-700/50'
                                            }`}
                                        >
                                            <div className="flex-1 overflow-hidden">
                                                <p className={`font-semibold truncate ${selectedTemplate?.id === template.id ? 'text-blue-700 dark:text-blue-300' : 'text-gray-800 dark:text-gray-200'}`}>{template.nome}</p>
                                                <p className="text-sm text-gray-500 dark:text-gray-400 truncate">{template.descricao}</p>
                                            </div>
                                            <div className="flex items-center gap-3 pl-2 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity flex-shrink-0">
                                                <button onClick={(e) => { e.stopPropagation(); handleOpenModal(template); }} className="text-gray-500 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-300" aria-label={`Editar ${template.nome}`}>
                                                    <i className="fas fa-pencil-alt"></i>
                                                </button>
                                                <button onClick={(e) => { e.stopPropagation(); handleDelete(template.id); }} className="text-gray-500 hover:text-red-600 dark:text-gray-400 dark:hover:text-red-500" aria-label={`Excluir ${template.nome}`}>
                                                    <i className="fas fa-trash-alt"></i>
                                                </button>
                                            </div>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                         ) : (
                            <div className="text-center py-10">
                                <p className="text-gray-500 dark:text-gray-400 text-sm">Nenhum modelo encontrado. Crie um novo para começar!</p>
                            </div>
                        )}
                    </CardBody>
                </Card>

                {selectedTemplate ? (
                    <Card className="lg:col-span-2">
                         <CardHeader className="flex justify-between items-center gap-2">
                            <div className="flex-1 min-w-0">
                                <h2 className="text-lg font-semibold text-gray-800 dark:text-white truncate">{selectedTemplate.nome}</h2>
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                   {selectedTemplate.nome === activeTemplateName ? (
                                        <span className="text-green-600 dark:text-green-400 font-medium flex items-center gap-2"><i className="fas fa-check-circle"></i>Modelo Ativo</span>
                                   ) : (
                                        <span>Visualizando Modelo</span>
                                   )}
                                </p>
                            </div>
                            <div className="flex items-center gap-2 flex-shrink-0">
                                <button
                                    onClick={() => handleOpenModal(selectedTemplate)}
                                    className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 dark:bg-gray-600 dark:text-gray-200 dark:hover:bg-gray-500 text-sm font-semibold flex items-center gap-2"
                                    aria-label={`Editar ${selectedTemplate.nome}`}
                                >
                                    <i className="fas fa-pencil-alt"></i> Editar
                                </button>
                                <button
                                    onClick={handleApplyClick}
                                    disabled={selectedTemplate.nome === activeTemplateName}
                                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 dark:disabled:bg-gray-600 transition-colors text-sm font-semibold flex items-center gap-2"
                                >
                                    <i className="fas fa-check"></i> Aplicar
                                </button>
                            </div>
                        </CardHeader>
                        <CardBody className="max-h-[calc(100vh-15rem)] overflow-y-auto">
                            <div className="space-y-4">
                                {selectedTemplate.atividades
                                    .sort((a,b) => a.horario_inicio.localeCompare(b.horario_inicio))
                                    .map((activity, index) => (
                                        <TemplateActivityItem key={index} activity={activity} />
                                ))}
                            </div>
                        </CardBody>
                    </Card>
                ) : (
                     <Card className="lg:col-span-2">
                        <CardBody className="flex items-center justify-center h-full">
                            <div className="text-center">
                                <i className="fas fa-clipboard-list fa-3x text-gray-400 mb-4"></i>
                                <h2 className="text-xl font-semibold text-gray-700 dark:text-gray-200">
                                    {templates.length > 0 ? "Selecione um Modelo" : "Nenhum Modelo Disponível"}
                                </h2>
                                <p className="text-gray-500 dark:text-gray-400 mt-2">
                                    {templates.length > 0 ? "Escolha um modelo da lista para ver os detalhes." : "Crie seu primeiro modelo para começar."}
                                </p>
                            </div>
                        </CardBody>
                    </Card>
                )}
            </div>

            {isModalOpen && (
                <TemplateFormModal 
                    isOpen={isModalOpen}
                    onClose={handleCloseModal}
                    onSave={handleSave}
                    template={editingTemplate}
                />
            )}
        </>
    );
};

export default TemplatesPage;
