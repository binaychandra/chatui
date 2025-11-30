import React from 'react';
import { TrendingUp, Clock } from 'lucide-react';

interface NewsItem {
    id: number;
    title: string;
    category: string;
    time: string;
    image: string;
    featured?: boolean;
}

const TrendingNews: React.FC = () => {
    const newsItems: NewsItem[] = [
        {
            id: 1,
            title: 'Unilever Reports 15% Growth in Sustainable Product Lines',
            category: 'FMCG',
            time: '2 hours ago',
            image: 'https://images.unsplash.com/photo-1556740738-b6a63e27c4df?w=800&h=600&fit=crop',
            featured: true
        },
        {
            id: 2,
            title: 'Nestlé Launches Plant-Based Dairy Alternative Range',
            category: 'Innovation',
            time: '5 hours ago',
            image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400&h=300&fit=crop'
        },
        {
            id: 3,
            title: 'P&G Announces Carbon-Neutral Packaging Initiative',
            category: 'Sustainability',
            time: '7 hours ago',
            image: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=400&h=300&fit=crop'
        }
    ];

    const featuredNews = newsItems.find(item => item.featured);
    const regularNews = newsItems.filter(item => !item.featured);

    return (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 hover:shadow-md transition-all duration-300 h-full flex flex-col">
            <div className="flex items-center gap-2 mb-3">
                <TrendingUp size={16} className="text-emerald-600" />
                <h2 className="text-lg font-bold text-slate-800">Trending News</h2>
            </div>

            <div className="flex-1 flex flex-col gap-3">
                {/* Featured News - Hero Card */}
                {featuredNews && (
                    <div
                        className="relative h-44 rounded-lg overflow-hidden cursor-pointer group"
                        style={{
                            backgroundImage: `url(${featuredNews.image})`,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center'
                        }}
                    >
                        {/* Gradient Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent"></div>

                        {/* Content */}
                        <div className="absolute inset-0 p-4 flex flex-col justify-end">
                            <div className="mb-1.5">
                                <span className="inline-block px-2 py-0.5 bg-emerald-500 text-white text-[10px] font-bold rounded">
                                    {featuredNews.category}
                                </span>
                            </div>
                            <h3 className="text-white font-bold text-base leading-tight mb-1.5 group-hover:text-emerald-300 transition-colors">
                                {featuredNews.title}
                            </h3>
                            <div className="flex items-center gap-1 text-slate-300 text-xs">
                                <Clock size={11} />
                                <span>{featuredNews.time}</span>
                            </div>
                        </div>

                        {/* Hover Effect */}
                        <div className="absolute inset-0 bg-slate-900/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    </div>
                )}

                {/* Regular News Items */}
                <div className="space-y-2.5">
                    {regularNews.map((news) => (
                        <div
                            key={news.id}
                            className="flex gap-2.5 cursor-pointer group"
                        >
                            {/* Thumbnail */}
                            <div
                                className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 bg-slate-100"
                                style={{
                                    backgroundImage: `url(${news.image})`,
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center'
                                }}
                            >
                                <div className="w-full h-full bg-slate-900/0 group-hover:bg-slate-900/20 transition-colors"></div>
                            </div>

                            {/* Content */}
                            <div className="flex-1 min-w-0">
                                <span className="inline-block px-1.5 py-0.5 bg-slate-100 text-slate-600 text-[9px] font-semibold rounded mb-0.5">
                                    {news.category}
                                </span>
                                <h4 className="text-xs font-semibold text-slate-800 line-clamp-2 leading-tight mb-0.5 group-hover:text-emerald-600 transition-colors">
                                    {news.title}
                                </h4>
                                <div className="flex items-center gap-1 text-slate-500 text-[10px]">
                                    <Clock size={9} />
                                    <span>{news.time}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default TrendingNews;
