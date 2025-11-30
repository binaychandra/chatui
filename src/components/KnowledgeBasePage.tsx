import React, { useState } from 'react';
import { PanelLeftOpen, Upload, Search, FileText, FileSpreadsheet, Presentation, Link as LinkIcon, ChevronDown, CheckCircle, Clock, XCircle, Pause, Trash2, RefreshCw } from 'lucide-react';
import Sidebar from './Sidebar';

// Document type definition
interface Document {
    id: string;
    name: string;
    type: 'pdf' | 'docx' | 'ppt' | 'txt' | 'md' | 'link';
    size: number;
    uploadedAt: string;
    uploadedBy: string;
    status: 'indexed' | 'processing' | 'failed' | 'queued';
    description?: string;
    indexProgress?: number;
    indexedAt?: string;
    chunksCount?: number;
    url?: string;
    errorMessage?: string;
}

// Mock data
const mockDocuments: Document[] = [
    {
        id: '1',
        name: 'Product_Specification_2024.pdf',
        type: 'pdf',
        size: 2457600,
        uploadedAt: '2024-11-24T10:30:00Z',
        uploadedBy: 'John Doe',
        status: 'indexed',
        description: 'Comprehensive product specifications and technical requirements for Q4 2024 releases',
        indexedAt: '2024-11-24T10:31:30Z',
        chunksCount: 1245
    },
    {
        id: '2',
        name: 'Q4_Financial_Report.pptx',
        type: 'ppt',
        size: 5242880,
        uploadedAt: '2024-11-26T09:15:00Z',
        uploadedBy: 'Sarah Chen',
        status: 'processing',
        description: 'Financial performance analysis and quarterly metrics for stakeholder review',
        indexProgress: 65
    },
    {
        id: '3',
        name: 'Technical_Documentation.docx',
        type: 'docx',
        size: 1048576,
        uploadedAt: '2024-11-25T14:20:00Z',
        uploadedBy: 'Mike Ross',
        status: 'indexed',
        description: 'API documentation and integration guidelines for external developers',
        indexedAt: '2024-11-25T14:22:15Z',
        chunksCount: 842
    },
    {
        id: '4',
        name: 'https://docs.example.com/api-reference',
        type: 'link',
        size: 0,
        uploadedAt: '2024-11-23T16:45:00Z',
        uploadedBy: 'Emily White',
        status: 'failed',
        description: 'External API reference documentation from vendor portal',
        errorMessage: 'Failed to fetch content from URL'
    },
    {
        id: '5',
        name: 'Meeting_Notes_Nov.txt',
        type: 'txt',
        size: 81920,
        uploadedAt: '2024-11-26T11:00:00Z',
        uploadedBy: 'David Kim',
        status: 'queued',
        description: 'Summary of team meetings and action items from November sessions'
    }
];

type FileTypeTab = 'all' | 'pdf' | 'docx' | 'ppt' | 'link';

const KnowledgeBasePage: React.FC = () => {
    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
    const [documents, setDocuments] = useState<Document[]>(mockDocuments);
    const [selectedTab, setSelectedTab] = useState<FileTypeTab>('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedDocs, setSelectedDocs] = useState<Set<string>>(new Set());
    const [uploadModalOpen, setUploadModalOpen] = useState(false);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [fileDescription, setFileDescription] = useState('');
    const [webLink, setWebLink] = useState('');

    const toggleSidebar = () => {
        setIsSidebarCollapsed(!isSidebarCollapsed);
    };

    // Handle file selection
    const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            setSelectedFile(file);
        }
    };

    // Handle file drop
    const handleFileDrop = (event: React.DragEvent<HTMLDivElement>) => {
        event.preventDefault();
        const file = event.dataTransfer.files?.[0];
        if (file) {
            setSelectedFile(file);
        }
    };

    // Reset upload modal
    const resetUploadModal = () => {
        setSelectedFile(null);
        setFileDescription('');
        setWebLink('');
        setUploadModalOpen(false);
    };

    // Handle upload (mock)
    const handleUpload = () => {
        if (selectedFile || webLink) {
            // In real implementation, this would upload to backend
            console.log('Uploading:', { file: selectedFile, description: fileDescription, link: webLink });
            resetUploadModal();
        }
    };

    // Filter documents by tab and search
    const filteredDocuments = documents.filter(doc => {
        const matchesTab = selectedTab === 'all' || doc.type === selectedTab;
        const matchesSearch = doc.name.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesTab && matchesSearch;
    });

    // Get counts for each tab
    const tabCounts = {
        all: documents.length,
        pdf: documents.filter(d => d.type === 'pdf').length,
        docx: documents.filter(d => d.type === 'docx' || d.type === 'txt' || d.type === 'md').length,
        ppt: documents.filter(d => d.type === 'ppt').length,
        link: documents.filter(d => d.type === 'link').length
    };

    // Statistics
    const indexedCount = documents.filter(d => d.status === 'indexed').length;

    // File type icon and color
    const getFileIcon = (type: Document['type']) => {
        switch (type) {
            case 'pdf':
                return <FileText className="text-red-500" size={20} />;
            case 'docx':
            case 'txt':
            case 'md':
                return <FileText className="text-blue-500" size={20} />;
            case 'ppt':
                return <Presentation className="text-orange-500" size={20} />;
            case 'link':
                return <LinkIcon className="text-purple-500" size={20} />;
        }
    };

    // Status icon and badge
    const getStatusBadge = (doc: Document) => {
        switch (doc.status) {
            case 'indexed':
                return (
                    <div className="flex items-center gap-1.5 text-emerald-600">
                        <CheckCircle size={16} />
                        <span className="text-xs font-medium">Indexed</span>
                    </div>
                );
            case 'processing':
                return (
                    <div className="flex items-center gap-1.5 text-blue-600">
                        <Clock size={16} className="animate-spin" />
                        <span className="text-xs font-medium">Processing {doc.indexProgress}%</span>
                    </div>
                );
            case 'failed':
                return (
                    <div className="flex items-center gap-1.5 text-red-600">
                        <XCircle size={16} />
                        <span className="text-xs font-medium">Failed</span>
                    </div>
                );
            case 'queued':
                return (
                    <div className="flex items-center gap-1.5 text-slate-500">
                        <Pause size={16} />
                        <span className="text-xs font-medium">Queued</span>
                    </div>
                );
        }
    };

    // Format file size
    const formatFileSize = (bytes: number) => {
        if (bytes === 0) return 'N/A';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
    };

    // Format date
    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        const now = new Date();
        const diffTime = Math.abs(now.getTime() - date.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays === 0) return 'Today';
        if (diffDays === 1) return 'Yesterday';
        if (diffDays < 7) return `${diffDays} days ago`;
        return date.toLocaleDateString();
    };

    // Handle document selection
    const toggleDocSelection = (docId: string) => {
        const newSelected = new Set(selectedDocs);
        if (newSelected.has(docId)) {
            newSelected.delete(docId);
        } else {
            newSelected.add(docId);
        }
        setSelectedDocs(newSelected);
    };

    // Handle select all
    const handleSelectAll = () => {
        if (selectedDocs.size === filteredDocuments.length) {
            setSelectedDocs(new Set());
        } else {
            setSelectedDocs(new Set(filteredDocuments.map(d => d.id)));
        }
    };

    // Delete document
    const handleDelete = (docId: string) => {
        setDocuments(documents.filter(d => d.id !== docId));
        const newSelected = new Set(selectedDocs);
        newSelected.delete(docId);
        setSelectedDocs(newSelected);
    };

    // Bulk delete
    const handleBulkDelete = () => {
        setDocuments(documents.filter(d => !selectedDocs.has(d.id)));
        setSelectedDocs(new Set());
    };

    return (
        <div className="flex h-full w-full overflow-hidden">
            {/* Sidebar */}
            <Sidebar
                isCollapsed={isSidebarCollapsed}
                toggleSidebar={toggleSidebar}
                mode="agent"
            />

            {/* Main Content */}
            <div className="flex-1 overflow-y-auto bg-gradient-to-br from-slate-50 via-blue-50/20 to-purple-50/20 relative">
                {/* Floating Toggle Button */}
                {isSidebarCollapsed && (
                    <button
                        onClick={toggleSidebar}
                        className="fixed left-4 bottom-4 z-50 p-3 bg-blue-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:bg-blue-700"
                    >
                        <PanelLeftOpen size={24} />
                    </button>
                )}

                <div className="max-w-[1600px] mx-auto py-8 px-8 flex flex-col gap-6">
                    {/* Header */}
                    <div>
                        <div className="flex items-center gap-3 mb-1">
                            <div className="p-2 bg-gradient-to-br from-purple-500 to-blue-600 rounded-lg shadow-sm">
                                <FileSpreadsheet className="w-6 h-6 text-white" />
                            </div>
                            <h1 className="text-3xl font-extrabold bg-gradient-to-r from-slate-900 via-purple-900 to-slate-900 bg-clip-text text-transparent tracking-tight">
                                Knowledge Base
                            </h1>
                        </div>
                        <p className="text-sm text-slate-600">
                            Manage documents for AI-powered responses • {indexedCount}/{documents.length} indexed
                        </p>
                    </div>

                    {/* Tabs */}
                    <div className="flex items-center gap-2 border-b border-slate-200">
                        {[
                            { key: 'all' as FileTypeTab, label: 'All Documents', count: tabCounts.all },
                            { key: 'pdf' as FileTypeTab, label: 'PDFs', count: tabCounts.pdf },
                            { key: 'docx' as FileTypeTab, label: 'Documents', count: tabCounts.docx },
                            { key: 'ppt' as FileTypeTab, label: 'Presentations', count: tabCounts.ppt },
                            { key: 'link' as FileTypeTab, label: 'Web Links', count: tabCounts.link }
                        ].map(tab => (
                            <button
                                key={tab.key}
                                onClick={() => setSelectedTab(tab.key)}
                                className={`px-4 py-2.5 text-sm font-medium transition-colors border-b-2 ${selectedTab === tab.key
                                    ? 'text-blue-600 border-blue-600'
                                    : 'text-slate-600 border-transparent hover:text-slate-900'
                                    }`}
                            >
                                {tab.label}
                                <span className="ml-2 px-2 py-0.5 bg-slate-100 text-slate-600 rounded-full text-xs">
                                    {tab.count}
                                </span>
                            </button>
                        ))}
                    </div>

                    {/* Search and Filter Bar */}
                    <div className="flex items-center gap-3">
                        <div className="relative w-1/2">
                            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                            <input
                                type="text"
                                placeholder="Search documents..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full py-2 px-3 pl-9 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                            />
                        </div>
                        {filteredDocuments.length > 0 && (
                            <button className="flex items-center gap-2 px-3 py-2 border border-slate-200 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors">
                                Sort by <ChevronDown size={14} />
                            </button>
                        )}
                        <button
                            onClick={() => setUploadModalOpen(true)}
                            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm font-medium text-sm ml-auto"
                        >
                            <Upload size={16} />
                            <span>Add New</span>
                        </button>
                    </div>

                    {/* Bulk Actions Bar */}
                    {selectedDocs.size > 0 && (
                        <div className="flex items-center justify-between px-4 py-3 bg-blue-50 border border-blue-200 rounded-lg">
                            <div className="flex items-center gap-3">
                                <input
                                    type="checkbox"
                                    checked={selectedDocs.size === filteredDocuments.length}
                                    onChange={handleSelectAll}
                                    className="w-4 h-4 text-blue-600 rounded cursor-pointer"
                                />
                                <span className="text-sm font-medium text-blue-900">
                                    {selectedDocs.size} selected
                                </span>
                            </div>
                            <button
                                onClick={handleBulkDelete}
                                className="flex items-center gap-2 px-3 py-1.5 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700 transition-colors"
                            >
                                <Trash2 size={16} />
                                Delete Selected
                            </button>
                        </div>
                    )}

                    {/* Document List */}
                    {filteredDocuments.length > 0 ? (
                        <div className="space-y-2">
                            {filteredDocuments.map(doc => (
                                <div
                                    key={doc.id}
                                    className={`bg-white border rounded-lg p-4 transition-all hover:shadow-md ${selectedDocs.has(doc.id) ? 'border-blue-500 bg-blue-50' : 'border-slate-200'
                                        }`}
                                >
                                    <div className="flex items-center gap-4">
                                        {/* Left: Checkbox + Icon + Name */}
                                        <div className="flex items-center gap-3 flex-1 min-w-0">
                                            <input
                                                type="checkbox"
                                                checked={selectedDocs.has(doc.id)}
                                                onChange={() => toggleDocSelection(doc.id)}
                                                className="w-4 h-4 text-blue-600 rounded cursor-pointer flex-shrink-0"
                                            />

                                            <div className="flex-shrink-0">
                                                {getFileIcon(doc.type)}
                                            </div>

                                            <div className="flex-1 min-w-0">
                                                <h3 className="text-sm font-semibold text-slate-900 truncate">
                                                    {doc.name}
                                                </h3>
                                                {doc.description && (
                                                    <p className="text-xs text-slate-600 line-clamp-1 mt-0.5">
                                                        {doc.description}
                                                    </p>
                                                )}
                                            </div>
                                        </div>

                                        {/* Middle: Status + Metadata */}
                                        <div className="flex items-center gap-6 flex-shrink-0">
                                            <div className="flex flex-col items-start gap-1">
                                                {getStatusBadge(doc)}
                                                {doc.status === 'indexed' && (
                                                    <div className="text-xs text-slate-600 flex items-center gap-1">
                                                        <span>📊</span>
                                                        <span>{doc.chunksCount?.toLocaleString()} chunks</span>
                                                    </div>
                                                )}
                                            </div>

                                            <div className="text-xs text-slate-500 flex flex-col gap-1">
                                                <div className="flex items-center gap-1.5">
                                                    <span className="font-medium">{formatFileSize(doc.size)}</span>
                                                </div>
                                                <div className="flex items-center gap-1.5">
                                                    <span>{formatDate(doc.uploadedAt)}</span>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Right: Actions */}
                                        <div className="flex items-center gap-2 flex-shrink-0">
                                            {doc.status === 'indexed' && (
                                                <button className="px-3 py-1.5 text-xs font-medium text-blue-600 hover:bg-blue-50 rounded-md transition-colors border border-blue-200">
                                                    View
                                                </button>
                                            )}
                                            {(doc.status === 'indexed' || doc.status === 'failed') && (
                                                <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 rounded-md transition-colors border border-slate-200">
                                                    <RefreshCw size={13} />
                                                    Reindex
                                                </button>
                                            )}
                                            <button
                                                onClick={() => handleDelete(doc.id)}
                                                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50 rounded-md transition-colors border border-red-200"
                                            >
                                                <Trash2 size={13} />
                                                Delete
                                            </button>
                                        </div>
                                    </div>

                                    {/* Progress bar for processing - Full width below */}
                                    {doc.status === 'processing' && doc.indexProgress !== undefined && (
                                        <div className="mt-3">
                                            <div className="flex items-center justify-between text-xs text-slate-600 mb-1.5">
                                                <span>Processing document...</span>
                                                <span className="font-medium">{doc.indexProgress}%</span>
                                            </div>
                                            <div className="w-full bg-slate-200 rounded-full h-1.5">
                                                <div
                                                    className="bg-blue-600 h-1.5 rounded-full transition-all duration-300"
                                                    style={{ width: `${doc.indexProgress}%` }}
                                                />
                                            </div>
                                        </div>
                                    )}

                                    {/* Error message - Full width below */}
                                    {doc.status === 'failed' && doc.errorMessage && (
                                        <div className="mt-3 text-xs text-red-600 bg-red-50 px-3 py-2 rounded-md border border-red-200">
                                            <span className="font-medium">Error: </span>{doc.errorMessage}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    ) : (
                        // Empty State
                        <div className="flex flex-col items-center justify-center py-20 text-center">
                            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                                <FileSpreadsheet className="w-8 h-8 text-slate-400" />
                            </div>
                            <h3 className="text-lg font-semibold text-slate-900 mb-2">
                                {searchQuery ? 'No documents found' : 'No documents yet'}
                            </h3>
                            <p className="text-sm text-slate-500 mb-6 max-w-sm">
                                {searchQuery
                                    ? 'Try adjusting your search or filter criteria'
                                    : 'Upload your first document to get started with AI-powered knowledge retrieval'}
                            </p>
                            {!searchQuery && (
                                <button
                                    onClick={() => setUploadModalOpen(true)}
                                    className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                                >
                                    <Upload size={18} />
                                    Upload Document
                                </button>
                            )}
                        </div>
                    )}
                </div>

                {/* Enhanced Upload Modal */}
                {uploadModalOpen && (
                    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                        <div className="bg-white rounded-xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                            <div className="flex items-center justify-between mb-4">
                                <h2 className="text-2xl font-bold text-slate-900">Upload Document</h2>
                                <button
                                    onClick={resetUploadModal}
                                    className="text-slate-400 hover:text-slate-600 transition-colors"
                                >
                                    <XCircle size={24} />
                                </button>
                            </div>

                            {/* File Upload Section */}
                            <div className="mb-4">
                                <label className="block text-sm font-semibold text-slate-700 mb-2">
                                    Select File
                                </label>
                                <div
                                    onDrop={handleFileDrop}
                                    onDragOver={(e) => e.preventDefault()}
                                    className="border-2 border-dashed border-slate-300 rounded-lg p-4 text-center hover:border-blue-400 transition-colors cursor-pointer"
                                >
                                    {selectedFile ? (
                                        <div className="flex items-center justify-center gap-3">
                                            <FileText className="w-6 h-6 text-blue-500" />
                                            <div className="text-left">
                                                <p className="text-sm font-semibold text-slate-900">{selectedFile.name}</p>
                                                <p className="text-xs text-slate-500">
                                                    {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                                                </p>
                                            </div>
                                            <button
                                                onClick={() => setSelectedFile(null)}
                                                className="ml-auto text-red-500 hover:text-red-700"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    ) : (
                                        <>
                                            <Upload className="w-8 h-8 text-slate-400 mx-auto mb-1.5" />
                                            <p className="text-xs text-slate-600 mb-1">
                                                Drag and drop your file here, or click to browse
                                            </p>
                                            <p className="text-xs text-slate-500 mb-2">
                                                PDF, DOCX, PPT, TXT, MD (Max 50MB)
                                            </p>
                                            <label className="inline-block px-3 py-1.5 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors cursor-pointer text-xs font-medium">
                                                <input
                                                    type="file"
                                                    onChange={handleFileSelect}
                                                    accept=".pdf,.docx,.pptx,.txt,.md"
                                                    className="hidden"
                                                />
                                                Choose File
                                            </label>
                                        </>
                                    )}
                                </div>
                            </div>

                            {/* OR Divider */}
                            <div className="flex items-center gap-4 mb-4">
                                <div className="flex-1 h-px bg-slate-200"></div>
                                <span className="text-xs text-slate-500 font-medium">OR</span>
                                <div className="flex-1 h-px bg-slate-200"></div>
                            </div>

                            {/* Web Link Section */}
                            <div className="mb-4">
                                <label className="block text-sm font-semibold text-slate-700 mb-2">
                                    Add Web Link
                                </label>
                                <div className="relative">
                                    <LinkIcon size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                                    <input
                                        type="url"
                                        value={webLink}
                                        onChange={(e) => setWebLink(e.target.value)}
                                        placeholder="https://example.com/documentation"
                                        className="w-full py-2.5 px-4 pl-10 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                                    />
                                </div>
                            </div>

                            {/* Description Field */}
                            <div className="mb-4">
                                <label className="block text-sm font-semibold text-slate-700 mb-2">
                                    Document Description *
                                    <span className="text-xs font-normal text-slate-500 ml-2">
                                        (What data does this document contain?)
                                    </span>
                                </label>
                                <textarea
                                    value={fileDescription}
                                    onChange={(e) => setFileDescription(e.target.value)}
                                    placeholder="E.g., Comprehensive product specifications and technical requirements for Q4 2024 releases..."
                                    rows={2}
                                    className="w-full py-2.5 px-4 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 resize-none"
                                />
                                <p className="text-xs text-slate-500 mt-1">
                                    {fileDescription.length}/200 characters
                                </p>
                            </div>

                            {/* Options */}
                            <div className="mb-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
                                <label className="flex items-start gap-2 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        defaultChecked
                                        className="mt-0.5 w-4 h-4 text-blue-600 rounded"
                                    />
                                    <div>
                                        <span className="text-sm font-medium text-slate-900">
                                            Auto-index after upload
                                        </span>
                                        <p className="text-xs text-slate-600 mt-0.5">
                                            Automatically process and index for AI retrieval
                                        </p>
                                    </div>
                                </label>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex gap-3">
                                <button
                                    onClick={resetUploadModal}
                                    className="flex-1 px-4 py-2.5 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors font-medium text-slate-700"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleUpload}
                                    disabled={!selectedFile && !webLink}
                                    className={`flex-1 px-4 py-2.5 rounded-lg font-medium transition-colors ${selectedFile || webLink
                                        ? 'bg-blue-600 text-white hover:bg-blue-700'
                                        : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                                        }`}
                                >
                                    Upload & Index
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default KnowledgeBasePage;
