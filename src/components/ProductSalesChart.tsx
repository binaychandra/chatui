import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
    { date: '1 Jul', currentMonth: 52, lastMonth: 38 },
    { date: '2 Jul', currentMonth: 45, lastMonth: 30 },
    { date: '3 Jul', currentMonth: 58, lastMonth: 42 },
    { date: '4 Jul', currentMonth: 48, lastMonth: 35 },
    { date: '5 Jul', currentMonth: 65, lastMonth: 50 },
    { date: '6 Jul', currentMonth: 60, lastMonth: 45 },
    { date: '7 Jul', currentMonth: 42, lastMonth: 28 },
    { date: '8 Jul', currentMonth: 52, lastMonth: 38 },
    { date: '9 Jul', currentMonth: 48, lastMonth: 32 },
    { date: '10 Jul', currentMonth: 62, lastMonth: 48 },
    { date: '11 Jul', currentMonth: 55, lastMonth: 40 },
    { date: '12 Jul', currentMonth: 68, lastMonth: 52 },
];

const ProductSalesChart: React.FC = () => {
    return (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-all duration-300">
            {/* Header with Title and Legend */}
            <div className="flex items-start justify-between mb-4">
                <div>
                    <h2 className="text-lg font-bold text-slate-800 mb-2">Product Sales</h2>
                    <div className="flex items-baseline gap-2">
                        <span className="text-2xl font-bold text-slate-800">$52,187</span>
                        <span className="text-xs font-semibold text-emerald-600">
                            ↑ 28.5% vs last month
                        </span>
                    </div>
                </div>

                {/* Legend - Top Right */}
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                        <span className="text-xs font-medium text-slate-600">Current Month</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-slate-400"></div>
                        <span className="text-xs font-medium text-slate-600">Last Month</span>
                    </div>
                </div>
            </div>

            {/* Chart */}
            <div style={{ width: '100%', height: 280 }}>
                <ResponsiveContainer>
                    <BarChart data={data} barGap={2}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                        <XAxis
                            dataKey="date"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: '#94a3b8', fontSize: 11 }}
                        />
                        <YAxis
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: '#94a3b8', fontSize: 11 }}
                            tickFormatter={(value) => `$${value}K`}
                        />
                        <Tooltip
                            contentStyle={{
                                backgroundColor: '#fff',
                                border: '1px solid #e2e8f0',
                                borderRadius: '8px',
                                fontSize: '12px',
                                color: '#1e293b',
                                padding: '12px',
                                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                            }}
                            cursor={{ fill: 'rgba(148, 163, 184, 0.1)' }}
                            formatter={(value: number) => [`$${value}K`, '']}
                        />
                        <Bar
                            dataKey="lastMonth"
                            fill="#94a3b8"
                            radius={[6, 6, 0, 0]}
                        />
                        <Bar
                            dataKey="currentMonth"
                            fill="#3b82f6"
                            radius={[6, 6, 0, 0]}
                        />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default ProductSalesChart;
