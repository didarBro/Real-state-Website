'use client';
import React, { useEffect } from 'react';
import { CheckCircle, AlertTriangle, X } from 'lucide-react';

export interface Notification {
    id: number;
    message: string;
    type: 'success' | 'error';
}

interface NotificationToastProps {
    notification: Notification;
    onClose: (id: number) => void;
}

export const NotificationToast: React.FC<NotificationToastProps> = ({ notification, onClose }) => {
    const Icon = notification.type === 'success' ? CheckCircle : AlertTriangle;
    const bgColor = notification.type === 'success' ? 'bg-green-500' : 'bg-red-500';

    useEffect(() => {
        const timer = setTimeout(() => onClose(notification.id), 4000);
        return () => clearTimeout(timer);
    }, [notification.id, onClose]);

    return (
        <div 
            className={`flex items-center p-4 mb-4 text-white rounded-lg shadow-lg ${bgColor} animate-in slide-in-from-top-2 duration-300`} 
            role="alert"
        >
            <Icon className="w-5 h-5 mr-3" />
            <div className="text-sm font-medium">{notification.message}</div>
            <button 
                onClick={() => onClose(notification.id)} 
                className="ml-auto p-1.5 hover:bg-white hover:bg-opacity-20 rounded-lg transition"
            >
                <X className="w-5 h-5" />
            </button>
        </div>
    );
};

interface NotificationContainerProps {
    notifications: Notification[];
    onClose: (id: number) => void;
}

export const NotificationContainer: React.FC<NotificationContainerProps> = ({ notifications, onClose }) => {
    if (notifications.length === 0) return null;
    
    return (
        <div className="fixed top-5 right-5 z-50 flex flex-col gap-2">
            {notifications.map((notification) => (
                <NotificationToast 
                    key={notification.id} 
                    notification={notification} 
                    onClose={onClose} 
                />
            ))}
        </div>
    );
};

