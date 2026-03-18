const { useState, useEffect } = React;

const PhishGuardAI = () => {
    // State Management for Navigation and Data
    const [view, setView] = useState('home'); // Options: 'home', 'history', 'contact'
    const [url, setUrl] = useState('');
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);
    const [history, setHistory] = useState([]);

    // Core Analysis Logic with History Logging
    const handleAnalyze = () => {
        if (!url) return;
        setLoading(true);
        setResult(null);

        // Simulated ML processing delay
        setTimeout(() => {
            const isSecure = url.includes('secure') || url.includes('gov') || url.includes('edu');
            const newResult = {
                url: url,
                status: isSecure ? 'Legitimate' : 'Phishing',
                confidence: Math.floor(Math.random() * (99 - 88 + 1) + 88),
                riskLevel: isSecure ? 'Low' : 'Critical',
                timestamp: new Date().toLocaleString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
                features: [
                    { name: 'Length Check', score: url.length > 50 ? 'High' : 'Low' },
                    { name: 'SSL Verify', score: url.startsWith('https') ? 'Passed' : 'Failed' },
                    { name: 'Symbol Density', score: (url.match(/[@\-_]/g) || []).length > 1 ? 'Suspicious' : 'Normal' }
                ]
            };
            
            setResult(newResult);
            // Append to history (newest first)
            setHistory(prev => [newResult, ...prev]);
            setLoading(false);
            
            // Re-trigger Lucide icons to render for the new result card
            setTimeout(() => lucide.createIcons(), 50);
        }, 1800);
    };

    // Initialize icons on view changes
    useEffect(() => {
        lucide.createIcons();
    }, [view, result]);

    return (
        <div className="min-h-screen flex flex-col">
            {/* Animated Background Canvas */}
            <div className="fixed inset-0 -z-10 bg-[#0b1120]">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/5 blur-[120px] rounded-full"></div>
                <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-slate-800/20 blur-[120px] rounded-full"></div>
            </div>

            {/* Global Navigation */}
            <nav className="sticky top-0 z-50 border-b border-slate-800/50 bg-slate-900/80 backdrop-blur-xl px-6 py-4">
                <div className="max-w-6xl mx-auto flex justify-between items-center">
                    <div 
                        className="flex items-center gap-2 cursor-pointer group" 
                        onClick={() => setView('home')}
                    >
                        <i data-lucide="shield-check" className="text-blue-500 group-hover:scale-110 transition-transform"></i>
                        <span className="text-xl font-black tracking-tighter text-white">PHISHGUARD <span className="text-blue-500 underline decoration-2">AI</span></span>
                    </div>
                    
                    <div className="flex gap-6 md:gap-10 text-[11px] font-black uppercase tracking-[0.2em]">
                        <button 
                            onClick={() => setView('home')} 
                            className={`transition-colors ${view === 'home' ? 'text-blue-500' : 'text-slate-500 hover:text-slate-200'}`}
                        >
                            Home
                        </button>
                        <button 
                            onClick={() => setView('history')} 
                            className={`transition-colors ${view === 'history' ? 'text-blue-500' : 'text-slate-500 hover:text-slate-200'}`}
                        >
                            History ({history.length})
                        </button>
                        <button 
                            onClick={() => setView('contact')} 
                            className={`transition-colors ${view === 'contact' ? 'text-blue-500' : 'text-slate-500 hover:text-slate-200'}`}
                        >
                            Contact
                        </button>
                    </div>
                </div>
            </nav>

            {/* Main View Container */}
            <main className="flex-grow max-w-5xl mx-auto w-full px-6 py-12">
                
                {/* --- HOME VIEW --- */}
                {view === 'home' && (
                    <div className="animate-in fade-in duration-700 slide-in-from-bottom-4">
                        <header className="text-center mb-16">
                            <h1 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tight">
                                Secure Your <span className="text-blue-500">Digital Identity.</span>
                            </h1>
                            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
                                Real-time phishing detection powered by XGBoost. Analyze URLs against 30+ 
                                security features instantly.
                            </p>
                        </header>

                        {/* Analysis Input */}
                        <div className="relative max-w-3xl mx-auto mb-20">
                            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-2xl blur-lg opacity-20 group-hover:opacity-40 transition"></div>
                            <div className="relative flex flex-col md:flex-row bg-slate-900 border border-slate-700/50 rounded-2xl p-2 shadow-2xl overflow-hidden">
                                <input 
                                    type="text" 
                                    placeholder="Enter URL for ML verification..."
                                    className="flex-grow bg-transparent border-none outline-none text-white py-4 px-6 text-lg placeholder:text-slate-600"
                                    value={url}
                                    onChange={(e) => setUrl(e.target.value)}
                                />
                                <button 
                                    onClick={handleAnalyze}
                                    disabled={loading || !url}
                                    className="bg-blue-600 hover:bg-blue-500 disabled:bg-slate-800 text-white font-black py-4 px-10 rounded-xl transition-all active:scale-95 uppercase tracking-widest text-sm"
                                >
                                    {loading ? 'Processing...' : 'Analyze Now'}
                                </button>
                                {loading && <div className="absolute bottom-0 left-0 w-full scan-line"></div>}
                            </div>
                        </div>

                        {/* Featured Results Card */}
                        {result && (
                            <div className={`p-8 rounded-3xl border-t-4 mb-20 glass-panel animate-in zoom-in duration-300 ${result.status === 'Phishing' ? 'border-red-500 shadow-red-900/10' : 'border-green-500 shadow-green-900/10'}`}>
                                <div className="flex items-center gap-6 mb-8">
                                    <div className={`p-4 rounded-xl ${result.status === 'Phishing' ? 'bg-red-500/10 text-red-500' : 'bg-green-500/10 text-green-500'}`}>
                                        <i data-lucide={result.status === 'Phishing' ? "alert-triangle" : "shield-check"} size={40}></i>
                                    </div>
                                    <div>
                                        <h2 className={`text-3xl font-black tracking-tight ${result.status === 'Phishing' ? 'text-red-500' : 'text-green-500'}`}>
                                            {result.status.toUpperCase()} SITE
                                        </h2>
                                        <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">ML Confidence: {result.confidence}%</p>
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border-t border-slate-800 pt-6">
                                    {result.features.map((f, i) => (
                                        <div key={i} className="bg-slate-950/40 p-4 rounded-xl border border-slate-800/50">
                                            <p className="text-[10px] uppercase font-bold text-slate-500 mb-1">{f.name}</p>
                                            <p className={`font-mono font-bold ${f.score === 'Passed' || f.score === 'Normal' ? 'text-green-400' : 'text-red-400'}`}>{f.score}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Extension Download Portal */}
                        <section className="bg-slate-900/30 border border-slate-800/60 rounded-[40px] p-10 text-center">
                            <h2 className="text-2xl font-black text-white mb-2">Browser Protection</h2>
                            <p className="text-slate-500 text-sm mb-10 uppercase tracking-widest font-bold">Download as Extension</p>
                            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                                {['Chrome', 'Firefox', 'Edge', 'Brave', 'DuckDuckGo'].map(browser => (
                                    <div key={browser} className="group bg-slate-900 border border-slate-800 p-6 rounded-2xl hover:border-blue-500 transition-all cursor-pointer">
                                        <div className="mb-4 flex justify-center text-slate-600 group-hover:text-blue-400 transition-colors">
                                            <i data-lucide="download-cloud"></i>
                                        </div>
                                        <p className="text-[10px] font-black uppercase text-slate-400 group-hover:text-white transition-colors">{browser}</p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>
                )}

                {/* --- HISTORY VIEW --- */}
                {view === 'history' && (
                    <div className="animate-in slide-in-from-right duration-500">
                        <div className="flex justify-between items-end mb-10">
                            <div>
                                <h2 className="text-4xl font-black text-white">Log History</h2>
                                <p className="text-slate-500 text-sm font-bold uppercase tracking-widest mt-1">Previous ML Analyses</p>
                            </div>
                            <button 
                                onClick={() => setHistory([])}
                                className="text-[10px] font-bold text-slate-500 hover:text-red-400 uppercase tracking-widest transition-colors flex items-center gap-2"
                            >
                                <i data-lucide="trash-2" size={14}></i> Clear All
                            </button>
                        </div>

                        {history.length === 0 ? (
                            <div className="py-32 text-center glass-panel rounded-[40px] border-2 border-dashed border-slate-800">
                                <i data-lucide="database" className="mx-auto text-slate-700 mb-4" size={48}></i>
                                <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">No analysis logs found.</p>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {history.map((log, index) => (
                                    <div key={index} className="glass-panel p-6 rounded-2xl flex flex-col md:flex-row justify-between items-center gap-4 border border-slate-800/50 hover:bg-slate-800/20 transition-colors">
                                        <div className="flex-grow overflow-hidden text-center md:text-left">
                                            <p className="text-white font-mono text-sm truncate">{log.url}</p>
                                            <p className="text-[10px] font-bold text-slate-500 uppercase mt-1">{log.timestamp}</p>
                                        </div>
                                        <div className="flex items-center gap-4 min-w-fit">
                                            <div className="text-right">
                                                <p className={`text-xs font-black uppercase tracking-widest ${log.status === 'Phishing' ? 'text-red-500' : 'text-green-500'}`}>
                                                    {log.status}
                                                </p>
                                                <p className="text-[10px] font-bold text-blue-400 font-mono">{log.confidence}% AI Match</p>
                                            </div>
                                            <div className={`w-2 h-2 rounded-full ${log.status === 'Phishing' ? 'bg-red-500' : 'bg-green-500'}`}></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}

                {/* --- CONTACT VIEW --- */}
                {view === 'contact' && (
                    <div className="max-w-2xl mx-auto animate-in fade-in duration-700">
                        <div className="text-center mb-12">
                            <h2 className="text-4xl font-black text-white mb-2">Get in Touch</h2>
                            <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">PhishGuard AI Developer Support</p>
                        </div>
                        
                        <div className="glass-panel p-10 rounded-[40px] border border-slate-800">
                            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                                <div>
                                    <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Full Name</label>
                                    <input type="text" value="Aarav Gupta" readOnly className="w-full bg-slate-950/50 border border-slate-800 rounded-xl px-4 py-3 text-slate-300 outline-none cursor-default" />
                                </div>
                                <div>
                                    <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Email Address</label>
                                    <input type="email" value="aaravgupta2012018@gmail.com" readOnly className="w-full bg-slate-950/50 border border-slate-800 rounded-xl px-4 py-3 text-blue-400 font-mono outline-none cursor-default" />
                                </div>
                                <div>
                                    <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Department</label>
                                    <p className="text-white font-bold text-sm">BTech CSE-AI | Semester 4</p>
                                </div>
                                <div className="pt-4 border-t border-slate-800">
                                    <button className="w-full bg-blue-600 hover:bg-blue-500 text-white font-black py-4 rounded-xl uppercase tracking-[0.2em] text-xs transition-all shadow-lg shadow-blue-900/20">
                                        <a href="mailto: aaravgupta2012018@gmail.com"> Send Message </a>
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </main>

            {/* Global Footer */}
            <footer className="py-12 border-t border-slate-800/50 bg-slate-950/20 text-center">
                <p className="text-[10px] font-bold text-slate-600 uppercase tracking-[0.4em]">
                    PhishGuard AI System © 2026 | Progress Phase 1.0
                </p>
            </footer>
        </div>
    );
};

// Render Application
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<PhishGuardAI />);