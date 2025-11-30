import React, { useState, useMemo } from 'react';
import { AreaChart, Area, ResponsiveContainer, YAxis } from 'recharts';
import { Search, ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react';
import { Product } from '../types';

const data = [
    { name: 'Jan', value: 400 },
    { name: 'Feb', value: 300 },
    { name: 'Mar', value: 550 },
    { name: 'Apr', value: 450 },
    { name: 'May', value: 600 },
    { name: 'Jun', value: 500 },
];

const products: Product[] = [
    { id: '1', name: 'Eco-Friendly Packaging', category: 'Sustainability', createdBy: 'Sarah Chen', status: 'active', stage: 'Development', forecast: data, createdAt: '2023-10-15' },
    { id: '2', name: 'Smart Home Hub v2', category: 'Electronics', createdBy: 'Mike Ross', status: 'planning', stage: 'Concept', forecast: data, createdAt: '2023-11-02' },
    { id: '3', name: 'Organic Energy Drink', category: 'Beverages', createdBy: 'Jessica Lee', status: 'development', stage: 'Testing', forecast: data, createdAt: '2023-09-20' },
    { id: '4', name: 'Wireless Earbuds Pro', category: 'Electronics', createdBy: 'David Kim', status: 'active', stage: 'Launch', forecast: data, createdAt: '2023-10-05' },
    { id: '5', name: 'Plant-Based Burger', category: 'Food', createdBy: 'Emily White', status: 'development', stage: 'Research', forecast: data, createdAt: '2023-11-10' },
];

type SortField = 'name' | 'category' | 'createdAt' | 'createdBy' | 'status' | 'stage';
type SortDirection = 'asc' | 'desc';

const ProductTable: React.FC = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [sortField, setSortField] = useState<SortField>('name');
    const [sortDirection, setSortDirection] = useState<SortDirection>('asc');
    const [selectedRows, setSelectedRows] = useState<Set<string>>(new Set());

    const handleSort = (field: SortField) => {
        if (sortField === field) {
            setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
        } else {
            setSortField(field);
            setSortDirection('asc');
        }
    };

    const handleSelectAll = (checked: boolean) => {
        if (checked) {
            const allIds = new Set(filteredAndSortedProducts.map(p => p.id));
            setSelectedRows(allIds);
        } else {
            setSelectedRows(new Set());
        }
    };

    const handleSelectRow = (id: string, checked: boolean) => {
        const newSelected = new Set(selectedRows);
        if (checked) {
            newSelected.add(id);
        } else {
            newSelected.delete(id);
        }
        setSelectedRows(newSelected);
    };

    const filteredAndSortedProducts = useMemo(() => {
        let result = [...products];

        // Filter by search
        if (searchQuery) {
            const query = searchQuery.toLowerCase();
            result = result.filter(product =>
                product.name.toLowerCase().includes(query) ||
                product.category.toLowerCase().includes(query) ||
                product.createdBy.toLowerCase().includes(query) ||
                product.status.toLowerCase().includes(query) ||
                product.stage.toLowerCase().includes(query)
            );
        }

        // Sort
        result.sort((a, b) => {
            const aValue = a[sortField];
            const bValue = b[sortField];

            if (aValue < bValue) return sortDirection === 'asc' ? -1 : 1;
            if (aValue > bValue) return sortDirection === 'asc' ? 1 : -1;
            return 0;
        });

        return result;
    }, [searchQuery, sortField, sortDirection]);

    const SortIcon = ({ field }: { field: SortField }) => {
        if (sortField !== field) return <ArrowUpDown size={14} className="opacity-30" />;
        return sortDirection === 'asc' ? <ArrowUp size={14} className="text-blue-500" /> : <ArrowDown size={14} className="text-blue-500" />;
    };

    return (
        <div className="bg-white border border-border-color rounded-2xl overflow-hidden shadow-sm transition-all duration-300 hover:shadow-lg">
            <div className="p-6 border-b border-border-color bg-gradient-to-br from-slate-50 to-white">
                {/* Title and Search Bar - Same Line */}
                <div className="flex items-center justify-between gap-4 mb-4">
                    <div className="flex items-center gap-3">
                        <div>
                            <h2 className="text-xl font-bold text-text-primary mb-1 tracking-tight">Active Products</h2>
                            <p className="text-sm text-text-secondary font-normal">Manage and monitor your product pipeline</p>
                        </div>
                        {selectedRows.size > 0 && (
                            <span className="px-3 py-1 bg-blue-500 text-white text-xs font-semibold rounded-full">
                                {selectedRows.size} selected
                            </span>
                        )}
                    </div>

                    {/* Search Bar - Shorter */}
                    <div className="relative w-64">
                        <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                        <input
                            type="text"
                            placeholder="Search products..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full py-2.5 px-4 pl-10 border border-border-color rounded-lg text-sm text-text-primary bg-white transition-all duration-200 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 placeholder:text-slate-300"
                        />
                    </div>
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full border-collapse min-w-[1000px]">
                    <thead>
                        <tr className="bg-gradient-to-b from-slate-50 to-slate-100 border-b-2 border-border-color">
                            {/* Select All Checkbox */}
                            <th className="p-4 text-left w-12">
                                <input
                                    type="checkbox"
                                    checked={selectedRows.size === filteredAndSortedProducts.length && filteredAndSortedProducts.length > 0}
                                    onChange={(e) => handleSelectAll(e.target.checked)}
                                    className="w-4 h-4 text-blue-600 bg-white border-gray-300 rounded focus:ring-blue-500 cursor-pointer"
                                />
                            </th>
                            <th onClick={() => handleSort('name')} className="p-4 text-left text-xs font-bold text-slate-500 uppercase tracking-widest cursor-pointer transition-colors select-none hover:bg-slate-200 hover:text-slate-700">
                                <div className="flex items-center gap-2">Product Name <SortIcon field="name" /></div>
                            </th>
                            <th onClick={() => handleSort('category')} className="p-4 text-left text-xs font-bold text-slate-500 uppercase tracking-widest cursor-pointer transition-colors select-none hover:bg-slate-200 hover:text-slate-700">
                                <div className="flex items-center gap-2">Category <SortIcon field="category" /></div>
                            </th>
                            <th onClick={() => handleSort('createdAt')} className="p-4 text-left text-xs font-bold text-slate-500 uppercase tracking-widest cursor-pointer transition-colors select-none hover:bg-slate-200 hover:text-slate-700">
                                <div className="flex items-center gap-2">Created Date <SortIcon field="createdAt" /></div>
                            </th>
                            <th onClick={() => handleSort('createdBy')} className="p-4 text-left text-xs font-bold text-slate-500 uppercase tracking-widest cursor-pointer transition-colors select-none hover:bg-slate-200 hover:text-slate-700">
                                <div className="flex items-center gap-2">Created By <SortIcon field="createdBy" /></div>
                            </th>
                            <th onClick={() => handleSort('status')} className="p-4 text-left text-xs font-bold text-slate-500 uppercase tracking-widest cursor-pointer transition-colors select-none hover:bg-slate-200 hover:text-slate-700">
                                <div className="flex items-center gap-2">Status <SortIcon field="status" /></div>
                            </th>
                            <th onClick={() => handleSort('stage')} className="p-4 text-left text-xs font-bold text-slate-500 uppercase tracking-widest cursor-pointer transition-colors select-none hover:bg-slate-200 hover:text-slate-700">
                                <div className="flex items-center gap-2">Stage <SortIcon field="stage" /></div>
                            </th>
                            <th className="p-4 text-left text-xs font-bold text-slate-500 uppercase tracking-widest">Forecast</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredAndSortedProducts.length > 0 ? (
                            filteredAndSortedProducts.map((product, index) => {
                                const isSelected = selectedRows.has(product.id);
                                return (
                                    <tr
                                        key={product.id}
                                        className={`
                                            border-b border-slate-100 transition-all duration-200 hover:bg-slate-50 hover:translate-x-0.5
                                            ${isSelected ? 'bg-blue-50' : index % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'}
                                        `}
                                    >
                                        {/* Row Checkbox */}
                                        <td className="p-4">
                                            <input
                                                type="checkbox"
                                                checked={isSelected}
                                                onChange={(e) => handleSelectRow(product.id, e.target.checked)}
                                                className="w-4 h-4 text-blue-600 bg-white border-gray-300 rounded focus:ring-blue-500 cursor-pointer"
                                            />
                                        </td>
                                        <td className="p-5 text-sm text-text-primary font-semibold tracking-tight">{product.name}</td>
                                        <td className="p-5 text-sm text-text-primary">{product.category}</td>
                                        <td className="p-5 text-sm text-text-primary">{product.createdAt}</td>
                                        <td className="p-5 text-sm text-text-secondary font-medium">{product.createdBy}</td>
                                        <td className="p-5 text-sm">
                                            <span className={`
                      inline-block px-3.5 py-1.5 rounded-lg text-xs font-bold capitalize tracking-wide border
                      ${product.status === 'active' ? 'bg-emerald-50 text-emerald-700 border-emerald-300' :
                                                    product.status === 'development' ? 'bg-blue-50 text-blue-800 border-blue-300' :
                                                        'bg-amber-50 text-amber-700 border-amber-300'}
                    `}>
                                                {product.status}
                                            </span>
                                        </td>
                                        <td className="p-5 text-sm text-text-secondary font-medium">{product.stage}</td>
                                        <td className="p-3 min-w-[180px]">
                                            <div style={{ width: '100%', height: 40 }}>
                                                <ResponsiveContainer>
                                                    <AreaChart data={product.forecast}>
                                                        <defs>
                                                            <linearGradient id={`gradient-${product.id}`} x1="0" y1="0" x2="0" y2="1">
                                                                <stop offset="0%" stopColor="#10b981" stopOpacity={0.3} />
                                                                <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                                                            </linearGradient>
                                                        </defs>
                                                        <YAxis hide domain={[0, 'dataMax + 100']} />
                                                        <Area
                                                            type="monotone"
                                                            dataKey="value"
                                                            stroke="#10b981"
                                                            strokeWidth={2}
                                                            fill={`url(#gradient-${product.id})`}
                                                        />
                                                    </AreaChart>
                                                </ResponsiveContainer>
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })
                        ) : (
                            <tr>
                                <td colSpan={8} className="p-12 text-center text-slate-500 italic">
                                    No products found matching "{searchQuery}"
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ProductTable;
