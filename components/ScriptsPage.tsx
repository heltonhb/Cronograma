
import React, { useState, useMemo } from 'react';
import { Card, CardBody, CardHeader, Modal } from './common';
import { ScriptPhase, ScriptType, GeneratedScript } from '../types';
import { generateSaleScript } from '../services/geminiService';

interface ScriptsPageProps {
    scriptPhases: ScriptPhase[];
}

interface ScriptFilterProps {
    activeFilter: ScriptType | 'all';
    onFilterChange: (filter: ScriptType | 'all') => void;
}

const ScriptFilter = ({ activeFilter, onFilterChange }: ScriptFilterProps) => {
    const filters: {key: ScriptType | 'all', label: string}[] = [
        { key: 'all', label: 'Todos' },
        { key: 'geral', label: 'Geral' },
        { key: 'dor', label: 'Ponto de Dor' },
        { key: 'ganho', label: 'Ganho/Benefício' },
    ];
    return (
        <div className="flex items-center border-b border-gray-200 dark:border-gray-700 mb-6">
            {filters.map(filter => (
                <button 
                    key={filter.key} 
                    onClick={() => onFilterChange(filter.key)}
                    className={`px-4 py-2 -mb-px text-sm font-medium border-b-2 transition-colors ${
                        activeFilter === filter.key
                        ? 'border-blue-600 text-blue-600 dark:text-blue-400'
                        : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'
                    }`}
                >
                    {filter.label}
                </button>
            ))}
        </div>
    );
}

interface AIScriptGeneratorProps {
    onScriptGenerated: (script: GeneratedScript) => void;
}

const AIScriptGenerator = ({ onScriptGenerated }: AIScriptGeneratorProps) => {
    const [topic, setTopic] = useState('');
    const [audience, setAudience] = useState('');
    const [type, setType] = useState<ScriptType>('geral');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!topic || !audience) {
            alert('Por favor, preencha os campos Tópico e Público Alvo.');
            return;
        }
        setIsLoading(true);
        const result = await generateSaleScript(topic, audience, type);
        if (result) {
            onScriptGenerated(result);
        }
        setIsLoading(false);
    }

    return (
        <Card className="mb-8">
            <CardHeader>
                <h3 className="text-lg font-semibold text-gray-800 dark:text-white flex items-center gap-2">
                    <i className="fas fa-brain text-blue-500"></i>
                    Gerador de Roteiro com IA
                </h3>
            </CardHeader>
            <CardBody>
                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
                    <div className="lg:col-span-1">
                        <label htmlFor="topic" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Tópico / Produto</label>
                        <input type="text" id="topic" value={topic} onChange={e => setTopic(e.target.value)} className="w-full bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:text-white" placeholder="ex: Novo Software CRM" />
                    </div>
                     <div className="lg:col-span-1">
                        <label htmlFor="audience" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Público Alvo</label>
                        <input type="text" id="audience" value={audience} onChange={e => setAudience(e.target.value)} className="w-full bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:text-white" placeholder="ex: Donos de Pequenas Empresas" />
                    </div>
                     <div className="lg:col-span-1">
                        <label htmlFor="type" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Tipo de Roteiro</label>
                         <select id="type" value={type} onChange={e => setType(e.target.value as ScriptType)} className="w-full bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:text-white">
                            <option value="geral">Geral</option>
                            <option value="dor">Ponto de Dor</option>
                            <option value="ganho">Ganho/Benefício</option>
                        </select>
                    </div>
                    <button type="submit" disabled={isLoading} className="w-full px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-blue-400 dark:disabled:bg-blue-800 transition-colors flex items-center justify-center gap-2">
                         {isLoading ? (<><i className="fas fa-spinner fa-spin"></i> Gerando...</>) : (<><i className="fas fa-wand-magic-sparkles"></i> Gerar Roteiro</>)}
                    </button>
                </form>
            </CardBody>
        </Card>
    );
};

const ScriptsPage = ({ scriptPhases }: ScriptsPageProps) => {
    const [activeFilter, setActiveFilter] = useState<ScriptType | 'all'>('all');
    const [expandedPhases, setExpandedPhases] = useState<string[]>(() => scriptPhases.map(p => p.phase));
    const [generatedScript, setGeneratedScript] = useState<GeneratedScript | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const togglePhase = (phase: string) => {
        setExpandedPhases(current =>
            current.includes(phase)
                ? current.filter(p => p !== phase)
                : [...current, phase]
        );
    };

    const handleScriptGenerated = (script: GeneratedScript) => {
        setGeneratedScript(script);
        setIsModalOpen(true);
    };

    const filteredScriptPhases = useMemo(() => {
        if (activeFilter === 'all') {
            return scriptPhases.filter(phase => phase.scripts.length > 0);
        }
        return scriptPhases
            .map(phase => ({
                ...phase,
                scripts: phase.scripts.filter(script => script.type === activeFilter)
            }))
            .filter(phase => phase.scripts.length > 0);
    }, [scriptPhases, activeFilter]);

    return (
        <div>
            <h1 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">Roteiros de Vendas</h1>
            <AIScriptGenerator onScriptGenerated={handleScriptGenerated} />
            <ScriptFilter activeFilter={activeFilter} onFilterChange={setActiveFilter} />

            <div className="space-y-4">
                {filteredScriptPhases.map(phase => (
                    <div key={phase.phase} className="border border-gray-200 dark:border-gray-700 rounded-lg">
                        <button onClick={() => togglePhase(phase.phase)} className="w-full flex justify-between items-center p-4 bg-gray-50 dark:bg-gray-800/50 hover:bg-gray-100 dark:hover:bg-gray-700/50 transition-colors">
                            <div>
                                <h3 className="font-semibold text-gray-800 dark:text-white text-left">{phase.phase}</h3>
                                <p className="text-sm text-gray-500 dark:text-gray-400 text-left">{phase.objective}</p>
                            </div>
                            <i className={`fas fa-chevron-down transition-transform ${expandedPhases.includes(phase.phase) ? 'rotate-180' : ''}`}></i>
                        </button>
                        {expandedPhases.includes(phase.phase) && (
                            <div className="p-4 space-y-4">
                                {phase.scripts.map(script => (
                                    <Card key={script.id}>
                                        <CardHeader>
                                            <h4 className="font-semibold text-gray-700 dark:text-gray-200">{script.title}</h4>
                                        </CardHeader>
                                        <CardBody>
                                            <p className="text-gray-600 dark:text-gray-300 whitespace-pre-wrap">{script.content}</p>
                                        </CardBody>
                                    </Card>
                                ))}
                            </div>
                        )}
                    </div>
                ))}
                 {filteredScriptPhases.length === 0 && (
                    <div className="text-center py-10">
                        <i className="fas fa-file-alt fa-2x text-gray-400 mb-2"></i>
                        <p className="text-gray-500 dark:text-gray-400">Nenhum roteiro corresponde ao filtro atual.</p>
                    </div>
                )}
            </div>

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Roteiro Gerado por IA" size="lg">
                {generatedScript && (
                    <div>
                        <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">{generatedScript.title}</h3>
                        <p className="text-gray-600 dark:text-gray-300 whitespace-pre-wrap">{generatedScript.content}</p>
                    </div>
                )}
            </Modal>
        </div>
    );
};

export default ScriptsPage;
