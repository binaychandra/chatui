import React from 'react';
import { TrendingUp, TrendingDown, Users, DollarSign, ShoppingCart, RotateCcw } from 'lucide-react';

interface MetricCardProps {
    title: string;
    value: string;
    change: string;
    isPositive: boolean;
    icon: React.ReactNode;
    color: string;
}

const MetricCard: React.FC<MetricCardProps> = ({ title, value, change, isPositive, icon, color }) => {
    return (
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200 hover:shadow-md transition-all duration-300 hover:-translate-y-0.5">
            <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                    <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-1">{title}</p>
                    <h3 className="text-2xl font-bold text-slate-800">{value}</h3>
                </div>
                <div className={`p-2.5 rounded-lg ${color}`}>
                    {icon}
                </div>
            </div>
            <div className="flex items-center gap-1.5">
                {isPositive ? (
                    <TrendingUp size={14} className="text-emerald-500" />
                ) : (
                    <TrendingDown size={14} className="text-red-500" />
                )}
                <span className={`text-xs font-semibold ${isPositive ? 'text-emerald-600' : 'text-red-600'}`}>
                    {change}
                </span>
            </div>
        </div>
    );
};

const SalesMetricsCards: React.FC = () => {
    const metrics = [
        {
            title: 'Total customers',
            value: '567,899',
            change: '2.5%',
            isPositive: true,
            icon: <Users size={20} className="text-blue-600" />,
            color: 'bg-blue-50'
        },
        {
            title: 'Total revenue',
            value: '$3,465 M',
            change: '0.5%',
            isPositive: true,
            icon: <DollarSign size={20} className="text-emerald-600" />,
            color: 'bg-emerald-50'
        },
        {
            title: 'Total orders',
            value: '1,136 M',
            change: '0.2%',
            isPositive: false,
            icon: <ShoppingCart size={20} className="text-purple-600" />,
            color: 'bg-purple-50'
        },
        {
            title: 'Total returns',
            value: '1,789',
            change: '0.12%',
            isPositive: true,
            icon: <RotateCcw size={20} className="text-orange-600" />,
            color: 'bg-orange-50'
        }
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {metrics.map((metric, index) => (
                <MetricCard key={index} {...metric} />
            ))}
        </div>
    );
};

export default SalesMetricsCards;
