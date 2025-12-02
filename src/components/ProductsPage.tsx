import React, { useState } from 'react';
import { Search, Package, ThumbsUp, ThumbsDown } from 'lucide-react';
import Sidebar from './Sidebar';

interface ProductAttributes {
    base_number_in_multipack: string[];
    choco: string[];
    flavour: string[];
    level_of_sugar: string[];
    pack_group: string[];
    product_range: string[];
    salty: string[];
    segment: string[];
    supersegment: string[];
}

interface Review {
    id: string;
    customerName: string;
    comment: string;
    date: string;
    sentiment: 'positive' | 'negative';
}

interface ProductDetails {
    code: string;
    name: string;
    region: 'EUBI' | 'EUCO';
    imageUrl: string;
    description: string;
    category: string;
    attributes: ProductAttributes;
    reviews: Review[];
}

// Mondelez product database
const productsDatabase: Record<string, ProductDetails> = {
    'MDLZ001': {
        code: 'MDLZ001',
        name: 'Cadbury Dairy Milk Multipack',
        region: 'EUBI',
        category: 'Chocolate Bars',
        imageUrl: 'https://images.unsplash.com/photo-1511381939415-e44015466834?w=600&auto=format&fit=crop',
        description: 'Premium chocolate multipack from Cadbury range, perfect for sharing and everyday enjoyment. Smooth milk chocolate made with a glass and a half of fresh milk.',
        attributes: {
            base_number_in_multipack: ['6 PACK'],
            choco: ['MILK'],
            flavour: ['CHOCOLATE'],
            level_of_sugar: [],
            pack_group: [],
            product_range: ['CADBURY'],
            salty: ['NO'],
            segment: [],
            supersegment: ['STANDARD']
        },
        reviews: [
            { id: '1', customerName: 'Sarah M.', comment: 'Absolutely delicious! The perfect smooth milk chocolate that melts in your mouth.', date: '2024-11-20', sentiment: 'positive' },
            { id: '2', customerName: 'James T.', comment: 'Great value for money and the whole family loves it.', date: '2024-11-15', sentiment: 'positive' },
            { id: '3', customerName: 'Emily R.', comment: 'Packaging could be better, some bars arrived slightly melted.', date: '2024-11-10', sentiment: 'negative' },
            { id: '4', customerName: 'David K.', comment: 'Too sweet for my taste, prefer dark chocolate.', date: '2024-11-05', sentiment: 'negative' },
        ]
    },
    'MDLZ002': {
        code: 'MDLZ002',
        name: 'Oreo Original Biscuits',
        region: 'EUBI',
        category: 'Biscuits',
        imageUrl: 'https://images.unsplash.com/photo-1606312619070-d48b4cda8e5f?w=600&auto=format&fit=crop',
        description: 'Classic Oreo sandwich cookies with smooth vanilla cream filling. The world\'s favorite cookie with a perfect balance of chocolatey biscuit and sweet cream.',
        attributes: {
            base_number_in_multipack: ['SINGLE'],
            choco: ['DARK'],
            flavour: ['CHOCOLATE', 'VANILLA'],
            level_of_sugar: [],
            pack_group: [],
            product_range: ['OREO'],
            salty: ['NO'],
            segment: [],
            supersegment: ['STANDARD']
        },
        reviews: [
            { id: '1', customerName: 'Lisa W.', comment: 'Classic taste that never disappoints. Perfect with milk!', date: '2024-11-22', sentiment: 'positive' },
            { id: '2', customerName: 'Michael P.', comment: 'Best cookies ever! Great for dunking or twisting.', date: '2024-11-18', sentiment: 'positive' },
            { id: '3', customerName: 'Anna S.', comment: 'A bit too sweet for me, but kids love them.', date: '2024-11-12', sentiment: 'negative' },
            { id: '4', customerName: 'Robert L.', comment: 'Cookies sometimes arrive broken in the package.', date: '2024-11-08', sentiment: 'negative' },
        ]
    },
    'MDLZ003': {
        code: 'MDLZ003',
        name: 'Cadbury Heroes Selection',
        region: 'EUCO',
        category: 'Chocolate Assortment',
        imageUrl: 'https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=600&auto=format&fit=crop',
        description: 'Assorted chocolates selection box featuring favorite Cadbury miniatures. Perfect for gifting or sharing with loved ones during special occasions.',
        attributes: {
            base_number_in_multipack: ['15 PACK'],
            choco: ['MILK', 'DARK'],
            flavour: ['CHOCOLATE', 'CARAMEL', 'FRUIT_NUTS'],
            level_of_sugar: ['STANDARD'],
            pack_group: ['SELECTION PACK'],
            product_range: ['CADBURY HEROES'],
            salty: ['NO'],
            segment: ['GIFT TO SHARE'],
            supersegment: ['GIVING']
        },
        reviews: [
            { id: '1', customerName: 'Jennifer H.', comment: 'Perfect for gifting! Great variety and everyone loves the selection.', date: '2024-11-25', sentiment: 'positive' },
            { id: '2', customerName: 'Thomas B.', comment: 'Excellent quality chocolates, beautifully packaged.', date: '2024-11-19', sentiment: 'positive' },
            { id: '3', customerName: 'Sophie C.', comment: 'Wish there were more of my favorite flavors in the mix.', date: '2024-11-14', sentiment: 'negative' },
            { id: '4', customerName: 'Mark D.', comment: 'Price is a bit high for the quantity provided.', date: '2024-11-09', sentiment: 'negative' },
        ]
    },
};

const ProductsPage: React.FC = () => {
    const [searchCode, setSearchCode] = useState('');
    const [selectedProduct, setSelectedProduct] = useState<ProductDetails | null>(null);
    const [searchAttempted, setSearchAttempted] = useState(false);
    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

    const handleSearch = () => {
        const product = productsDatabase[searchCode.toUpperCase()];
        setSelectedProduct(product || null);
        setSearchAttempted(true);
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    };

    const toggleSidebar = () => {
        setIsSidebarCollapsed(!isSidebarCollapsed);
    };

    const renderAttributeSection = (label: string, values: string[]) => {
        if (values.length === 0) return null;
        return (
            <div className="mb-6">
                <h3 className="text-sm font-bold text-slate-700 mb-3 uppercase tracking-wide">{label}</h3>
                <div className="flex flex-wrap gap-2">
                    {values.map((value, idx) => (
                        <span
                            key={idx}
                            className="px-3 py-1.5 bg-slate-100 text-slate-700 rounded text-sm"
                        >
                            {value}
                        </span>
                    ))}
                </div>
            </div>
        );
    };

    const positiveReviews = selectedProduct?.reviews.filter(r => r.sentiment === 'positive') || [];
    const negativeReviews = selectedProduct?.reviews.filter(r => r.sentiment === 'negative') || [];

    return (
        <div className="flex h-full w-full overflow-hidden">
            {/* Sidebar */}
            <Sidebar
                isCollapsed={isSidebarCollapsed}
                toggleSidebar={toggleSidebar}
                mode="manual"
            />

            {/* Main Content */}
            <div className="flex-1 overflow-y-auto bg-white">
                <div className="max-w-[1200px] mx-auto py-8 px-12">
                    {/* Search Section */}
                    <div className="mb-8">
                        <div className="flex gap-3 items-center mb-4">
                            <div className="flex-1 relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                <input
                                    type="text"
                                    placeholder="Enter product code"
                                    value={searchCode}
                                    onChange={(e) => setSearchCode(e.target.value)}
                                    onKeyPress={handleKeyPress}
                                    className="w-full pl-10 pr-4 py-2.5 border border-slate-300 rounded text-sm focus:border-slate-400 focus:outline-none"
                                />
                            </div>
                            <button
                                onClick={handleSearch}
                                className="px-5 py-2.5 bg-slate-900 text-white font-medium rounded hover:bg-slate-800 transition-colors text-sm"
                            >
                                Search
                            </button>
                        </div>
                        <div className="flex gap-2 flex-wrap items-center">
                            <span className="text-xs text-slate-500">Quick search:</span>
                            {Object.keys(productsDatabase).map((code) => (
                                <button
                                    key={code}
                                    onClick={() => {
                                        setSearchCode(code);
                                        setSelectedProduct(productsDatabase[code]);
                                        setSearchAttempted(true);
                                    }}
                                    className="px-2.5 py-1 bg-slate-100 text-slate-700 rounded text-xs hover:bg-slate-200 transition-colors"
                                >
                                    {code}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Product Display or Empty State */}
                    {!selectedProduct && !searchAttempted && (
                        <div className="py-20 text-center">
                            <div className="w-16 h-16 mx-auto mb-4 bg-slate-100 rounded-full flex items-center justify-center">
                                <Package size={32} className="text-slate-400" />
                            </div>
                            <h3 className="text-xl font-semibold text-slate-800 mb-1">No Product Selected</h3>
                            <p className="text-slate-500 text-sm">Enter a product code above to view details</p>
                        </div>
                    )}

                    {!selectedProduct && searchAttempted && (
                        <div className="py-20 text-center">
                            <div className="w-16 h-16 mx-auto mb-4 bg-red-100 rounded-full flex items-center justify-center">
                                <Search size={32} className="text-red-500" />
                            </div>
                            <h3 className="text-xl font-semibold text-slate-800 mb-1">Product Not Found</h3>
                            <p className="text-slate-500 text-sm">Product code "{searchCode}" does not exist</p>
                        </div>
                    )}

                    {selectedProduct && (
                        <div>
                            {/* Product Main Section */}
                            <div className="flex gap-12 mb-12">
                                {/* Left - Product Image */}
                                <div className="w-80 flex-shrink-0">
                                    <div className="ml-8">
                                        <img
                                            src={selectedProduct.imageUrl}
                                            alt={selectedProduct.name}
                                            className="w-full h-auto object-contain rounded-lg"
                                        />
                                    </div>
                                </div>

                                {/* Right - Product Details */}
                                <div className="flex-1">
                                    {/* Breadcrumb */}
                                    <div className="text-sm text-slate-500 mb-4">
                                        Home / Products / {selectedProduct.category}
                                    </div>

                                    {/* Product Title */}
                                    <h1 className="text-4xl font-light text-slate-900 mb-6 leading-tight">
                                        {selectedProduct.name}
                                    </h1>

                                    {/* Region & Code */}
                                    <div className="mb-6 pb-6 border-b border-slate-200">
                                        <div className="flex items-center gap-4">
                                            <span className="px-3 py-1 bg-slate-900 text-white rounded text-xs font-medium">
                                                {selectedProduct.region}
                                            </span>
                                            <span className="text-sm text-slate-600">
                                                Code: {selectedProduct.code}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Product Description */}
                                    <div className="mb-8">
                                        <p className="text-slate-600 leading-relaxed">
                                            {selectedProduct.description}
                                        </p>
                                    </div>

                                    {/* Attributes Sections */}
                                    {renderAttributeSection('Product Range', selectedProduct.attributes.product_range)}
                                    {renderAttributeSection('Base Number in Multipack', selectedProduct.attributes.base_number_in_multipack)}
                                    {renderAttributeSection('Chocolate Type', selectedProduct.attributes.choco)}
                                    {renderAttributeSection('Flavour', selectedProduct.attributes.flavour)}
                                    {renderAttributeSection('Sugar Level', selectedProduct.attributes.level_of_sugar)}
                                    {renderAttributeSection('Salty', selectedProduct.attributes.salty)}
                                    {renderAttributeSection('Pack Group', selectedProduct.attributes.pack_group)}
                                    {renderAttributeSection('Segment', selectedProduct.attributes.segment)}
                                    {renderAttributeSection('Super Segment', selectedProduct.attributes.supersegment)}
                                </div>
                            </div>

                            {/* Customer Reviews Section */}
                            <div className="pt-8 border-t border-slate-200">
                                <h2 className="text-2xl font-light text-slate-900 mb-8">Customer Reviews</h2>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    {/* Positive Reviews */}
                                    <div>
                                        <div className="flex items-center gap-2 mb-4">
                                            <ThumbsUp size={20} className="text-green-600" />
                                            <h3 className="text-lg font-semibold text-slate-800">Positive Feedback</h3>
                                        </div>
                                        <div className="space-y-4">
                                            {positiveReviews.map((review) => (
                                                <div key={review.id} className="bg-green-50 border border-green-100 rounded-lg p-4">
                                                    <div className="flex items-start justify-between mb-2">
                                                        <span className="font-semibold text-slate-800 text-sm">{review.customerName}</span>
                                                        <span className="text-xs text-slate-500">{review.date}</span>
                                                    </div>
                                                    <p className="text-slate-700 text-sm leading-relaxed">{review.comment}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Negative Reviews */}
                                    <div>
                                        <div className="flex items-center gap-2 mb-4">
                                            <ThumbsDown size={20} className="text-red-600" />
                                            <h3 className="text-lg font-semibold text-slate-800">Constructive Feedback</h3>
                                        </div>
                                        <div className="space-y-4">
                                            {negativeReviews.map((review) => (
                                                <div key={review.id} className="bg-red-50 border border-red-100 rounded-lg p-4">
                                                    <div className="flex items-start justify-between mb-2">
                                                        <span className="font-semibold text-slate-800 text-sm">{review.customerName}</span>
                                                        <span className="text-xs text-slate-500">{review.date}</span>
                                                    </div>
                                                    <p className="text-slate-700 text-sm leading-relaxed">{review.comment}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProductsPage;
