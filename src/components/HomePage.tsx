import React, { useState } from 'react';
import { PanelLeftOpen } from 'lucide-react';
import Sidebar from './Sidebar';
import SalesMetricsCards from './SalesMetricsCards';
import ProductSalesChart from './ProductSalesChart';
import TrendingNews from './TrendingNews';
import BestPerformingProducts from './BestPerformingProducts';
import RetailerDistribution from './RetailerDistribution';
import HelloPage from './HelloPage';

const HomePage: React.FC = () => {
    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

    const toggleSidebar = () => {
        setIsSidebarCollapsed(!isSidebarCollapsed);
    };

    return (
        <div className="flex h-full w-full overflow-hidden">
            {/* Sidebar */}
            <Sidebar
                isCollapsed={isSidebarCollapsed}
                toggleSidebar={toggleSidebar}
                mode="manual"
            />

            {/* Main Content */}
            <div className="flex-1 overflow-y-auto bg-gradient-to-br from-slate-50 via-blue-50/20 to-purple-50/20 relative">
                {/* Floating Toggle Button (visible when sidebar is collapsed) */}
                {isSidebarCollapsed && (
                    <button
                        onClick={toggleSidebar}
                        className="fixed left-4 bottom-4 z-50 p-3 bg-blue-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:bg-blue-700 md:hidden"
                    >
                        <PanelLeftOpen size={24} />
                    </button>
                )}

                <div className="max-w-[1600px] mx-auto py-8 px-8 flex flex-col gap-8 md:px-4 md:py-6">
                    {/* Sales Metrics Cards */}
                    <div className="animate-[fadeInUp_0.3s_ease-out]">
                        <SalesMetricsCards />
                    </div>


                    {/* Product Sales Chart/Trending News Row */}
                    <div className="flex gap-6 animate-[fadeInUp_0.4s_ease-out]">
                        <div style={{ width: '60%' }}>
                            <ProductSalesChart />
                        </div>
                        <div style={{ width: '40%' }}>
                            <TrendingNews />
                        </div>
                    </div>

                    {/* Retailer Distribution/Best Performing Products Row */}
                    <div className="flex gap-6 animate-[fadeInUp_0.5s_ease-out]">
                        <div style={{ width: '40%' }}>
                            <RetailerDistribution />
                        </div>
                        <div style={{ width: '60%' }}>
                            <BestPerformingProducts />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HomePage;
