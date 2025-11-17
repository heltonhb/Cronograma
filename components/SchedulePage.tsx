
import React, { useState } from 'react';
import { Activity, Status } from '../types';
import { Card, CardBody, Modal } from './common';
import { predictConversionChance, ConversionPrediction } from '../services/geminiService';

interface SchedulePageProps {
  activities: Activity[];
  onUpdateActivity: (activity: Activity) => void;
}

const statusClasses: Record<Status, string> = {
    concluido: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
    em_andamento: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
    nao_iniciado: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300',
    pausado: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300',
    cancelado: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300',
};
const statusOptions: Status[] = ['nao_iniciado', 'em_andamento', 'concluido', 'pausado', 'cancelado'];

interface AIPredictionDisplayProps {
    prediction: ConversionPrediction | null;
    isPredicting: boolean;
    onPredict: () => void;
    activity: Activity;
}

const AIPredictionDisplay = ({ prediction, isPredicting, onPredict, activity }: AIPredictionDisplayProps) => {
    const probability = prediction?.probability ?? 0;
    const circumference = 2 * Math.PI * 45; // 2 * pi * r
    const strokeDashoffset = circumference - (probability / 100) * circumference;

    const getRingColor = (prob: number) => {
        if (prob >= 75) return 'stroke-green-500';
        if (prob >= 50) return 'stroke-yellow-500';
        return 'stroke-red-500';
    }

    return (
        <div className="mt-6 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
            <h4 className="text-md font-semibold text-gray-700 dark:text-gray-200 mb-3">Análise com IA</h4>
            {prediction ? (
                 <div className="flex items-center gap-4">
                    <div className="relative h-28 w-28 flex-shrink-0">
                        <svg className="w-full h-full" viewBox="0 0 100 100">
                            <circle className="text-gray-200 dark:text-gray-600" strokeWidth="10" stroke="currentColor" fill="transparent" r="45" cx="50" cy="50" />
                            <circle
                                className={`transform -rotate-90 origin-center transition-all duration-1000 ${getRingColor(probability)}`}
                                strokeWidth="10"
                                strokeDasharray={circumference}
                                strokeDashoffset={strokeDashoffset}
                                strokeLinecap="round"
                                stroke="currentColor"
                                fill="transparent"
                                r="45"
                                cx="50"
                                cy="50"
                            />
                        </svg>
                        <span className="absolute inset-0 flex items-center justify-center text-2xl font-bold text-gray-800 dark:text-white">{probability}%</span>
                    </div>
                    <div>
                         <p className="font-semibold text-gray-800 dark:text-gray-100">Chance de Conversão</p>
                         <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">{prediction.explanation}</p>
                    </div>
                </div>
            ) : (
                <div className="text-center">
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">Analise esta atividade para prever sua probabilidade de levar a uma venda.</p>
                     <button
                        onClick={onPredict}
                        disabled={isPredicting}
                        className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-blue-400 dark:disabled:bg-blue-800 transition-colors flex items-center justify-center gap-2"
                    >
                        {isPredicting ? (
                           <><i className="fas fa-spinner fa-spin"></i> Analisando...</>
                        ) : (
                           <><i className="fas fa-brain"></i> Obter Previsão</>
                        )}
                    </button>
                </div>
            )}
        </div>
    );
};

interface ActivityDetailModalProps {
    activity: Activity | null;
    isOpen: boolean;
    onClose: () => void;
    onStatusChange: (status: Status) => void;
}

const ActivityDetailModal = ({ activity, isOpen, onClose, onStatusChange }: ActivityDetailModalProps) => {
    const [prediction, setPrediction] = useState<ConversionPrediction | null>(null);
    const [isPredicting, setIsPredicting] = useState(false);
    
    const handleGetPrediction = async () => {
        if (activity) {
            setIsPredicting(true);
            setPrediction(null);
            const result = await predictConversionChance(activity);
            setPrediction(result);
            setIsPredicting(false);
        }
    };

    // Reset prediction when activity changes
    React.useEffect(() => {
        setPrediction(null);
    }, [activity]);

    if (!activity) return null;

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Detalhes da Atividade" size="lg">
            <div className="space-y-4">
                <div className="flex items-start gap-4">
                    <span className="text-4xl">{activity.icone}</span>
                    <div>
                        <h3 className="text-xl font-bold text-gray-800 dark:text-white">{activity.nome}</h3>
                        <p className="text-gray-500 dark:text-gray-400">{activity.horario_inicio} - {activity.horario_fim}</p>
                    </div>
                </div>
                <p className="text-gray-600 dark:text-gray-300">{activity.descricao}</p>
                
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                    <div>
                        <label htmlFor="status" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Status</label>
                        <select
                            id="status"
                            value={activity.status}
                            onChange={(e) => onStatusChange(e.target.value as Status)}
                            className="w-full bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
                        >
                            {statusOptions.map(opt => 
                                <option key={opt} value={opt}>{opt.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}</option>
                            )}
                        </select>
                    </div>
                     <div>
                        <p className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Prioridade</p>
                        <p className="w-full text-gray-900 text-sm p-2.5 dark:text-white">{activity.prioridade}</p>
                    </div>
                </div>
                <div>
                     <p className="text-sm font-medium text-gray-700 dark:text-gray-300">Observações</p>
                     <p className="text-gray-600 dark:text-gray-300 mt-1">{activity.observacoes || 'Nenhuma observação registrada.'}</p>
                </div>

                <AIPredictionDisplay prediction={prediction} isPredicting={isPredicting} onPredict={handleGetPrediction} activity={activity} />
            </div>
        </Modal>
    );
}

interface ActivityTimelineItemProps {
    activity: Activity;
    onClick: () => void;
}

// FIX: Change to React.FC to correctly type as a component, resolving `key` prop error.
const ActivityTimelineItem: React.FC<ActivityTimelineItemProps> = ({ activity, onClick }) => {
    return (
        <div className="flex items-start gap-4">
            <div className="flex flex-col items-center">
                <p className="font-mono text-sm text-gray-500 dark:text-gray-400">{activity.horario_inicio}</p>
                <div className="h-4 w-px bg-gray-300 dark:bg-gray-600 my-1"></div>
                <div className="w-3 h-3 rounded-full border-2 border-blue-500 bg-gray-50 dark:bg-gray-800"></div>
                <div className="flex-grow w-px bg-gray-300 dark:bg-gray-600"></div>
            </div>
            <div className="flex-grow -mt-1 w-full">
                <Card className="hover:shadow-md hover:-translate-y-0.5 transition-all cursor-pointer" onClick={onClick}>
                    <CardBody className="flex items-center gap-4">
                        <div className="text-3xl" style={{color: activity.cor}}>{activity.icone}</div>
                        <div className="flex-1">
                            <p className="font-semibold text-gray-800 dark:text-gray-200">{activity.nome}</p>
                            <p className="text-sm text-gray-500 dark:text-gray-400">{activity.descricao}</p>
                        </div>
                        <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${statusClasses[activity.status]}`}>
                            {activity.status.replace('_', ' ')}
                        </span>
                    </CardBody>
                </Card>
            </div>
        </div>
    );
};


const SchedulePage = ({ activities, onUpdateActivity }: SchedulePageProps) => {
    const [selectedActivity, setSelectedActivity] = useState<Activity | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleActivityClick = (activity: Activity) => {
        setSelectedActivity(activity);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setSelectedActivity(null);
    };

    const handleStatusChange = (newStatus: Status) => {
        if (selectedActivity) {
            const updatedActivity = { ...selectedActivity, status: newStatus };
            onUpdateActivity(updatedActivity);
            setSelectedActivity(updatedActivity); 
        }
    };

    const sortedActivities = [...activities].sort((a, b) => a.horario_inicio.localeCompare(b.horario_inicio));

    return (
        <div>
            <h1 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">Agenda de Hoje</h1>
            <div className="space-y-4">
                {sortedActivities.map(activity => (
                    <ActivityTimelineItem key={activity.id} activity={activity} onClick={() => handleActivityClick(activity)} />
                ))}
            </div>
            <ActivityDetailModal 
                activity={selectedActivity} 
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                onStatusChange={handleStatusChange}
            />
        </div>
    );
};

export default SchedulePage;
