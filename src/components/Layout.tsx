import React, { useState } from 'react';
import Sidebar from './Sidebar';
import ChatArea from './ChatArea';
import { PanelLeftOpen } from 'lucide-react';

const Layout: React.FC = () => {
    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

    const toggleSidebar = () => {
        setIsSidebarCollapsed(!isSidebarCollapsed);
    };

    return (
        <div className="flex flex-col w-full h-full bg-background overflow-hidden">
            <div className="flex flex-1 overflow-hidden">
                <Sidebar
                    isCollapsed={isSidebarCollapsed}
                    toggleSidebar={toggleSidebar}
                    mode="agent"
                />

                <main className="flex flex-col flex-1 h-full relative overflow-hidden">
                    {/* Floating Toggle Button (visible when sidebar is collapsed) */}
                    {isSidebarCollapsed && (
                        <button
                            className="absolute top-4 left-4 z-50 p-2.5 bg-white border border-slate-200 rounded-lg text-slate-700 cursor-pointer transition-all shadow-sm flex items-center justify-center hover:bg-slate-50 hover:shadow-md"
                            onClick={toggleSidebar}
                            aria-label="Expand Sidebar"
                        >
                            <PanelLeftOpen size={20} />
                        </button>
                    )}

                    <div className="flex-1 overflow-hidden relative">
                        <ChatArea />
                    </div>
                </main>
            </div>
        </div>
    );
};

export default Layout;
