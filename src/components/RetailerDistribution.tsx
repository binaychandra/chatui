import React, { useState } from 'react';
import { Store } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

interface RetailerData {
    name: string;
    value: number;
    color: string;
}

const RetailerDistribution: React.FC = () => {
    const [activeIndex, setActiveIndex] = useState<number | null>(null);

    const data: RetailerData[] = [
        { name: 'Tesco', value: 28, color: '#3b82f6' },
        { name: 'Sainsbury', value: 24, color: '#10b981' },
        { name: 'ASDA', value: 22, color: '#f59e0b' },
        { name: 'Morrisons', value: 16, color: '#8b5cf6' },
        { name: 'Others', value: 10, color: '#64748b' },
    ];

    const onPieEnter = (_: any, index: number) => {
        setActiveIndex(index);
    };

    const onPieLeave = () => {
        setActiveIndex(null);
    };

    const CustomTooltip = ({ active, payload }: any) => {
        if (active && payload && payload.length) {
            return (
                <div className="bg-slate-800 text-white px-3 py-2 rounded-lg text-sm">
                    <p className="font-bold">{payload[0].name}</p>
                    <p className="text-slate-300">{payload[0].value}%</p>
                </div>
            );
        }
        return null;
    };

    return (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-all duration-300 h-full flex flex-col">
            <div className="flex items-center gap-2 mb-5">
                <Store size={16} className="text-purple-600" />
                <h2 className="text-lg font-bold text-slate-800">Retailer Distribution</h2>
            </div>

            <div className="flex-1 flex items-center gap-6">
                {/* Doughnut Chart */}
                <div className="flex-shrink-0" style={{ width: '220px', height: '220px' }}>
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={data}
                                cx="50%"
                                cy="50%"
                                outerRadius={95}
                                innerRadius={62}
                                paddingAngle={2}
                                dataKey="value"
                                onMouseEnter={onPieEnter}
                                onMouseLeave={onPieLeave}
                                cornerRadius={6}
                            >
                                {data.map((entry, index) => (
                                    <Cell
                                        key={`cell-${index}`}
                                        fill={entry.color}
                                        opacity={activeIndex === null || activeIndex === index ? 1 : 0.6}
                                        className="transition-opacity duration-200"
                                    />
                                ))}
                            </Pie>
                            <Tooltip content={<CustomTooltip />} />
                        </PieChart>
                    </ResponsiveContainer>
                </div>

                {/* Legend */}
                <div className="flex-1 space-y-3.5">
                    {data.map((retailer, index) => (
                        <div
                            key={retailer.name}
                            className="flex items-center justify-between p-2.5 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
                            onMouseEnter={() => setActiveIndex(index)}
                            onMouseLeave={() => setActiveIndex(null)}
                        >
                            <div className="flex items-center gap-2 flex-1">
                                <div
                                    className="w-3 h-3 rounded-full flex-shrink-0"
                                    style={{ backgroundColor: retailer.color }}
                                ></div>
                                <span className="text-xs font-medium text-slate-700">{retailer.name}</span>
                            </div>
                            <span className="text-xs font-bold text-slate-800">{retailer.value}%</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default RetailerDistribution;
