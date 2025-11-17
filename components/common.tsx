
import React, { ReactNode } from 'react';

// Card component refactored to remove React.FC for better type inference and modern practices.
// The props type now explicitly includes children.
interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  className?: string;
}

// FIX: Change to React.FC to resolve issues with key, onClick, and children props.
export const Card: React.FC<CardProps> = ({ children, className = '', ...props }) => {
  return (
    <div className={`bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 ${className}`} {...props}>
      {children}
    </div>
  );
};

// CardHeader component refactored to remove React.FC.
interface CardHeaderProps {
  children: ReactNode;
  className?: string;
}

// FIX: Change to React.FC to resolve issues with children props.
export const CardHeader: React.FC<CardHeaderProps> = ({ children, className = '' }) => (
    <div className={`p-4 sm:p-6 border-b border-gray-200 dark:border-gray-700 ${className}`}>
        {children}
    </div>
);

// CardBody component refactored to remove React.FC.
interface CardBodyProps {
    children: ReactNode;
    className?: string;
}

// FIX: Change to React.FC to resolve issues with children props.
export const CardBody: React.FC<CardBodyProps> = ({ children, className = '' }) => (
    <div className={`p-4 sm:p-6 ${className}`}>
        {children}
    </div>
);

// Modal component refactored to remove React.FC.
interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    children: ReactNode;
    footer?: ReactNode;
    size?: 'sm' | 'md' | 'lg';
}

// FIX: Change to React.FC to resolve issues with children props.
export const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children, footer, size = 'md' }) => {
    if (!isOpen) return null;

    const sizeClasses = {
        sm: 'max-w-md',
        md: 'max-w-xl',
        lg: 'max-w-3xl'
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm z-50 flex justify-center items-center p-4" onClick={onClose}>
            <div 
                className={`bg-white dark:bg-gray-800 rounded-xl shadow-2xl w-full ${sizeClasses[size]} flex flex-col max-h-[90vh]`}
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex justify-between items-center p-4 border-b border-gray-200 dark:border-gray-700 sticky top-0 bg-white dark:bg-gray-800 z-10">
                    <h2 className="text-lg font-semibold text-gray-800 dark:text-white">{title}</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
                        <i className="fas fa-times"></i>
                    </button>
                </div>
                <div className="overflow-y-auto p-6">
                    {children}
                </div>
                {footer && (
                    <div className="p-4 border-t border-gray-200 dark:border-gray-700 flex justify-end gap-3 sticky bottom-0 bg-white dark:bg-gray-800 z-10">
                        {footer}
                    </div>
                )}
            </div>
        </div>
    );
};

// Toast component refactored to remove React.FC.
interface ToastProps {
  message: string;
  type: 'success' | 'error' | 'info';
  onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, type, onClose }) => {
    const baseClasses = "flex items-center w-full max-w-xs p-4 space-x-4 rtl:space-x-reverse text-gray-500 bg-white divide-x rtl:divide-x-reverse divide-gray-200 rounded-lg shadow dark:text-gray-400 dark:divide-gray-700 space-x dark:bg-gray-800";
    const icons = {
        success: 'fa-check text-green-500 dark:text-green-400',
        error: 'fa-times text-red-500 dark:text-red-400',
        info: 'fa-info-circle text-blue-500 dark:text-blue-400'
    };
    const iconWrapperClasses = "inline-flex items-center justify-center h-8 w-8 rounded-lg";
    const bgClasses = {
        success: 'bg-green-100 dark:bg-green-800',
        error: 'bg-red-100 dark:bg-red-800',
        info: 'bg-blue-100 dark:bg-blue-800'
    }

    return (
        <div className={baseClasses} role="alert">
            <div className={`${iconWrapperClasses} ${bgClasses[type]}`}>
                <i className={`fas ${icons[type]}`}></i>
            </div>
            <div className="ps-4 text-sm font-normal">{message}</div>
            <button onClick={onClose} className="-mx-1.5 -my-1.5 ms-auto bg-white text-gray-400 hover:text-gray-900 rounded-lg focus:ring-2 focus:ring-gray-300 p-1.5 hover:bg-gray-100 inline-flex items-center justify-center h-8 w-8 dark:text-gray-500 dark:hover:text-white dark:bg-gray-800 dark:hover:bg-gray-700">
                <i className="fas fa-times"></i>
            </button>
        </div>
    );
};

// PlaceholderPage component refactored to remove React.FC.
interface PlaceholderPageProps {
    pageName: string;
}
export const PlaceholderPage: React.FC<PlaceholderPageProps> = ({ pageName }) => (
    <div className="flex items-center justify-center h-[calc(100vh-12rem)]">
        <div className="text-center">
            <i className="fas fa-tools fa-3x text-gray-400 mb-4"></i>
            <h2 className="text-2xl font-semibold text-gray-700 dark:text-gray-200">Página em Construção</h2>
            <p className="text-gray-500 dark:text-gray-400 mt-2">A página '{pageName}' ainda não foi implementada.</p>
        </div>
    </div>
);

interface StatCardProps {
  icon: string;
  label: string;
  value: string | number;
  color: string;
}

export const StatCard: React.FC<StatCardProps> = ({ icon, label, value, color }) => {
  const colorClasses: Record<string, { bg: string, text: string }> = {
    green: { bg: 'bg-green-100 dark:bg-green-900', text: 'text-green-600 dark:text-green-400' },
    blue: { bg: 'bg-blue-100 dark:bg-blue-900', text: 'text-blue-600 dark:text-blue-400' },
    purple: { bg: 'bg-purple-100 dark:bg-purple-900', text: 'text-purple-600 dark:text-purple-400' },
    yellow: { bg: 'bg-yellow-100 dark:bg-yellow-900', text: 'text-yellow-600 dark:text-yellow-400' },
  };

  const currentColors = colorClasses[color] || { bg: 'bg-gray-100 dark:bg-gray-900', text: 'text-gray-600 dark:text-gray-400' };

  return (
    <Card className="flex-1">
      <CardBody className="flex items-center gap-4">
        <div className={`h-12 w-12 rounded-lg flex items-center justify-center ${currentColors.bg}`}>
          <i className={`fas ${icon} fa-lg ${currentColors.text}`}></i>
        </div>
        <div>
          <p className="text-sm text-gray-500 dark:text-gray-400">{label}</p>
          <p className="text-2xl font-bold text-gray-800 dark:text-white">{value}</p>
        </div>
      </CardBody>
    </Card>
  );
};
