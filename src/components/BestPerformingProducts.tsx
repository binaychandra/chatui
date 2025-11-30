import React from 'react';
import { Trophy, TrendingUp } from 'lucide-react';

interface Product {
    name: string;
    sales: number;
    growth: number;
    color: string;
}

const BestPerformingProducts: React.FC = () => {
    const products: Product[] = [
        { name: 'Premium Coffee Blend', sales: 8500, growth: 12.5, color: 'bg-blue-500' },
        { name: 'Organic Green Tea', sales: 7800, growth: 18.2, color: 'bg-emerald-500' },
        { name: 'Dark Chocolate Bar', sales: 7200, growth: 8.7, color: 'bg-amber-500' },
        { name: 'Natural Energy Drink', sales: 6900, growth: 22.3, color: 'bg-purple-500' },
        { name: 'Protein Cereal Mix', sales: 6500, growth: 15.1, color: 'bg-cyan-500' },
    ];

    const maxSales = Math.max(...products.map(p => p.sales));

    return (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-all duration-300">
            <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2">
                    <Trophy size={16} className="text-amber-600" />
                    <h2 className="text-lg font-bold text-slate-800">Best Performing Products</h2>
                </div>
            </div>

            <div className="space-y-4">
                {products.map((product, index) => (
                    <div key={index} className="group">
                        <div className="flex items-center justify-between mb-1.5">
                            <span className="text-xs font-semibold text-slate-800 group-hover:text-slate-900 transition-colors">
                                {product.name}
                            </span>
                            <div className="flex items-center gap-2">
                                <span className="text-xs font-bold text-slate-700">${product.sales.toLocaleString()}</span>
                                <div className="flex items-center gap-0.5 text-emerald-600">
                                    <TrendingUp size={10} />
                                    <span className="text-[10px] font-semibold">{product.growth}%</span>
                                </div>
                            </div>
                        </div>

                        {/* Horizontal Bar */}
                        <div className="relative h-7 bg-slate-100 rounded-lg overflow-hidden">
                            <div
                                className={`h-full ${product.color} transition-all duration-500 rounded-lg flex items-center justify-end pr-2 group-hover:opacity-90`}
                                style={{ width: `${(product.sales / maxSales) * 100}%` }}
                            >
                                <span className="text-white text-[10px] font-bold opacity-90">
                                    {((product.sales / maxSales) * 100).toFixed(0)}%
                                </span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default BestPerformingProducts;
