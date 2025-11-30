import React, { useState } from 'react';
import { PanelLeftOpen } from 'lucide-react';
import Sidebar from './Sidebar';
import NPDPipeline from './NPDPipeline';
import ProductTable from './ProductTable';

const NPDPage: React.FC = () => {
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
                    {/* Header Section */}
                    <div className="flex items-center gap-3 px-2">
                        <div className="p-2 bg-gradient-to-br from-purple-500 to-blue-600 rounded-lg shadow-sm">
                            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                            </svg>
                        </div>
                        <div>
                            <h1 className="text-3xl font-extrabold bg-gradient-to-r from-slate-900 via-purple-900 to-slate-900 bg-clip-text text-transparent tracking-tight">
                                New Product Development
                            </h1>
                            <p className="text-sm text-slate-500 font-medium mt-1">
                                Track and manage your product development pipeline
                            </p>
                        </div>
                    </div>

                    {/* NPD Pipeline */}
                    <div className="animate-[fadeInUp_0.3s_ease-out]">
                        <NPDPipeline />
                    </div>

                    {/* Active Products Table */}
                    <div className="animate-[fadeInUp_0.4s_ease-out]">
                        <ProductTable />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default NPDPage;
