// Common type definitions for the application

export type ModeType = 'manual' | 'agent';

export interface ModeProps {
    mode: ModeType;
    onModeChange: (mode: ModeType) => void;
}

export interface StatItem {
    icon: React.ComponentType<{ size?: number }>;
    label: string;
    value: string;
    trend: number;
    color?: 'blue' | 'green' | 'purple' | 'orange';
}

export interface ForecastData {
    month: number;
    value: number;
}

export interface Product {
    id: number;
    name: string;
    category: 'Chocolate' | 'Biscuits' | 'Gum and Candy' | 'Cheese';
    createdAt: string;
    creator: string;
    status: 'Active' | 'In Development' | 'Planning';
    stage: string;
    forecast: ForecastData[];
}

export interface Message {
    id: string;
    text: string;
    sender: 'user' | 'bot';
    timestamp: Date;
}
