import React, { useState, useRef, useEffect } from 'react';
import {
    Mic,
    Paperclip,
    ArrowUp,
    TrendingUp,
    Lightbulb,
    Zap,
    BarChart3
} from 'lucide-react';
import { Message } from '../types';

const ChatArea: React.FC = () => {
    const [messages, setMessages] = useState<Message[]>([]);
    const [inputValue, setInputValue] = useState('');
    const [hasStarted, setHasStarted] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = () => {
        if (!inputValue.trim()) return;

        const newMessage: Message = {
            id: Date.now().toString(),
            text: inputValue,
            sender: 'user',
            timestamp: new Date(),
        };

        setMessages((prev) => [...prev, newMessage]);
        setInputValue('');
        setHasStarted(true);

        // Simulate bot response
        setTimeout(() => {
            const botResponse: Message = {
                id: (Date.now() + 1).toString(),
                text: "I'm analyzing that for you. Here are some insights based on current market trends...",
                sender: 'bot',
                timestamp: new Date(),
            };
            setMessages((prev) => [...prev, botResponse]);
        }, 1000);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    const suggestions = [
        {
            icon: <Lightbulb size={20} />,
            text: "Help me create an NPD in chocolate category",
            color: "blue" as const
        },
        {
            icon: <Zap size={20} />,
            text: "Analyze competitor pricing for energy drinks",
            color: "green" as const
        },
        {
            icon: <BarChart3 size={20} />,
            text: "Forecast Q4 sales for plant-based snacks",
            color: "purple" as const
        }
    ];

    const newsItems = [
        { category: "CHOCOLATE", title: "Cocoa prices hit 5-year high amid supply concerns", source: "MarketWatch", time: "2h ago" },
        { category: "BEVERAGES", title: "New functional soda brand raises $50M Series B", source: "TechCrunch", time: "4h ago" },
        { category: "SNACKS", title: "Global demand for protein bars projected to double by 2026", source: "Bloomberg", time: "6h ago" },
        { category: "DAIRY", title: "Plant-based cheese market sees 15% YoY growth", source: "FoodDive", time: "8h ago" },
        { category: "PACKAGING", title: "EU regulations on plastic packaging to tighten in 2024", source: "Reuters", time: "12h ago" }
    ];

    const handleSuggestionClick = (text: string) => {
        setInputValue(text);
        // Focus the input (optional, but good UX)
        const inputElement = document.querySelector('.chat-input') as HTMLTextAreaElement;
        if (inputElement) {
            inputElement.focus();
        }
    };

    return (
        <div className="flex flex-col flex-1 h-full relative bg-white">
            {/* Messages Area */}
            <div className={`
        flex flex-col flex-1 overflow-y-auto py-8 scroll-smooth
        ${!hasStarted ? 'hidden' : ''}
      `}>
                <div className="w-full max-w-[800px] mx-auto px-6 flex flex-col gap-6 pb-[100px]">
                    {messages.map((msg) => (
                        <div
                            key={msg.id}
                            className={`flex w-full ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                        >
                            <div className={`
                ${msg.sender === 'user'
                                    ? 'max-w-[80%] p-4 rounded-xl text-base leading-relaxed shadow-sm bg-gray-100 text-gray-800 rounded-br-sm'
                                    : 'w-full text-base leading-relaxed text-gray-800'}
              `}>
                                {msg.text}
                            </div>
                        </div>
                    ))}
                    <div ref={messagesEndRef} />
                </div>
            </div>

            {/* Input Area - Centered initially, bottom when active */}
            <div className={`
        w-full transition-all duration-500 ease-out flex justify-center z-10
        ${!hasStarted ? 'h-full items-center pt-8' : 'absolute bottom-0 left-0 py-4 bg-gradient-to-t from-white via-white/80 to-transparent'}
      `}>
                <div className="w-full max-w-[800px] px-6 flex flex-col gap-4 items-center">

                    {/* Welcome Section (Only visible initially) */}
                    <div className={`
            text-center w-full transition-all duration-300 ease-out
            ${hasStarted ? 'opacity-0 -translate-y-5 pointer-events-none hidden' : ''}
          `}>
                        <div className="mb-6">
                            <h1 className="text-4xl font-bold text-slate-800 mb-2 tracking-tight md:text-3xl">
                                Good Morning, John
                            </h1>
                            <p className="text-lg text-slate-500 mb-6">
                                Ready to innovate? Start by exploring trends or creating a new product.
                            </p>
                        </div>

                        {/* Suggestions Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full mb-2 justify-center">
                            {suggestions.map((suggestion, index) => (
                                <div
                                    key={index}
                                    className={`
                    flex items-center gap-3 px-4 py-3 border rounded-lg cursor-pointer transition-all duration-200 text-left h-auto min-h-[60px] hover:-translate-y-0.5 hover:shadow-sm
                    ${suggestion.color === 'blue' ? 'bg-blue-50 border-blue-100 hover:bg-blue-100 hover:border-blue-200' : ''}
                    ${suggestion.color === 'green' ? 'bg-emerald-50 border-emerald-100 hover:bg-emerald-100 hover:border-emerald-200' : ''}
                    ${suggestion.color === 'purple' ? 'bg-violet-50 border-violet-100 hover:bg-violet-100 hover:border-violet-200' : ''}
                  `}
                                    onClick={() => handleSuggestionClick(suggestion.text)}
                                >
                                    <div className={`
                    p-1.5 rounded-lg flex items-center justify-center shrink-0 bg-white
                    ${suggestion.color === 'blue' ? 'text-blue-500' : ''}
                    ${suggestion.color === 'green' ? 'text-emerald-500' : ''}
                    ${suggestion.color === 'purple' ? 'text-violet-500' : ''}
                  `}>
                                        {suggestion.icon}
                                    </div>
                                    <span className="text-sm font-medium text-slate-700 leading-snug">
                                        {suggestion.text}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Input Box */}
                    <div className={`
                        w-full relative bg-gray-100 border border-transparent transition-all duration-200 shadow-sm focus-within:bg-white focus-within:border-border-color focus-within:shadow-md
                        ${hasStarted ? 'rounded-xl' : 'rounded-2xl'}
                    `}>
                        <textarea
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            onKeyDown={handleKeyDown}
                            placeholder="Ask anything..."
                            className={`
                                chat-input w-full bg-transparent border-none text-base text-gray-800 resize-none outline-none leading-relaxed placeholder:text-gray-400
                                ${hasStarted ? 'p-3 pr-32 min-h-[3rem]' : 'p-6 pr-32 min-h-[6rem]'}
                            `}
                            rows={hasStarted ? 1 : 3}
                        />

                        <div className="absolute right-3 bottom-3 flex items-center gap-2">
                            <button type="button" className="p-2 rounded-lg text-gray-400 transition-all flex items-center justify-center hover:bg-black/5 hover:text-gray-600">
                                <Paperclip size={20} />
                            </button>
                            <button type="button" className="p-2 rounded-lg text-gray-400 transition-all flex items-center justify-center hover:bg-black/5 hover:text-gray-600">
                                <Mic size={20} />
                            </button>
                            <button
                                type="submit"
                                disabled={!inputValue.trim()}
                                onClick={handleSend}
                                className={`
                  p-2 rounded-lg flex items-center justify-center transition-all
                  ${inputValue.trim()
                                        ? 'bg-gray-800 text-white cursor-pointer hover:bg-black'
                                        : 'bg-gray-200 text-gray-400 cursor-not-allowed'}
                `}
                            >
                                <ArrowUp size={20} />
                            </button>
                        </div>
                    </div>

                    {/* Trending News (Only visible initially) */}
                    <div className={`
            w-full max-w-[680px] mx-auto mt-2 transition-opacity duration-300
            ${hasStarted ? 'opacity-0 pointer-events-none hidden' : ''}
          `}>
                        <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3 flex items-center justify-start gap-2">
                            <TrendingUp size={16} className="text-blue-500" />
                            Trending in FMCG
                        </h3>
                        <div className="flex flex-col gap-2">
                            {newsItems.slice(0, 3).map((news, index) => (
                                <div
                                    key={index}
                                    className="bg-white border border-slate-100 rounded-lg px-3 py-2 transition-all duration-200 cursor-pointer flex items-center gap-3 h-10 hover:border-slate-200 hover:bg-slate-50 hover:translate-x-0.5"
                                >
                                    <div className="p-1 bg-blue-50 text-blue-500 rounded-md flex items-center justify-center shrink-0">
                                        <TrendingUp size={14} />
                                    </div>
                                    <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded uppercase tracking-wide whitespace-nowrap shrink-0 md:hidden">
                                        {news.category}
                                    </span>
                                    <div className="text-sm font-medium text-slate-700 text-left whitespace-nowrap overflow-hidden text-ellipsis flex-1">
                                        {news.title}
                                    </div>
                                    <span className="text-[10px] text-slate-400 whitespace-nowrap shrink-0 ml-auto">
                                        {news.time}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ChatArea;
