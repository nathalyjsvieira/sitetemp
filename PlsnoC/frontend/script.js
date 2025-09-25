const { useState, useEffect, useRef } = React;
const { createRoot } = ReactDOM;

// ATENÇÃO: Cole aqui os códigos Base64 das suas logos
const criviaPretoLogoBase64 = "COLE_AQUI_O_CODIGO_DA_SUA_LOGO_PRETA";
const criviaBrancoLogoBase64 = "COLE_AQUI_O_CODIGO_DA_SUA_LOGO_BRANCA";

// --- URL Base da API (aponte para seu backend) ---
const API_URL = 'http://localhost:5000/api';

// --- Ícones ---
const Search = (props) => (<svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><path d="m21 21-4.3-4.3"></path></svg>);
const RefreshCw = (props) => (<svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"></path><path d="M21 3v5h-5"></path><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"></path><path d="M8 16H3v5"></path></svg>);
const FileText = (props) => (<svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><line x1="10" y1="9" x2="8"y2="9"></line></svg>);
const FileDown = (props) => (<svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><path d="M12 18v-6"/><path d="m9 15 3 3 3-3"/></svg>);
const FilePlus = (props) => (<svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="12" y1="18" x2="12" y2="12"/><line x1="9" y1="15" x2="15" y2="15"/></svg>);
const User = (props) => (<svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>);
const Home = (props) => (<svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>);
const Thermometer = (props) => (<svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z"></path></svg>);
const SettingsIcon = (props) => (<svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.08a2 2 0 0 1 1 1.73v.5a2 2 0 0 1-1 1.73l-.15.08a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.73v-.5a2 2 0 0 1 1-1.73l.15-.08a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.43.25a2 2 0 0 1-2 0z"></path><circle cx="12" cy="12" r="3"></circle></svg>);
const Menu = (props) => (<svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" y1="12" x2="20" y2="12"></line><line x1="4" y1="6" x2="20" y2="6"></line><line x1="4" y1="18" x2="20" y2="18"></line></svg>);
const X = (props) => (<svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6L6 18"></path><path d="M6 6L18 18"></path></svg>);
const Sun = (props) => (<svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2"></path><path d="M12 20v2"></path><path d="m4.93 4.93 1.41 1.41"></path><path d="m17.66 17.66 1.41 1.41"></path><path d="M2 12h2"></path><path d="M20 12h2"></path><path d="m6.34 17.66-1.41 1.41"></path><path d="m19.07 4.93-1.41 1.41"></path></svg>);
const Moon = (props) => (<svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path></svg>);


// --- Componentes Auxiliares (Definidos ANTES de serem usados) ---
const LineChart = ({ data, title, isDarkMode, isCompactMode }) => {
    const canvasRef = useRef(null);
    const chartRef = useRef(null);
    const textColor = isDarkMode ? '#e2e8f0' : '#334155';
    const gridColor = isDarkMode ? '#475569' : '#e2e8f0';

    useEffect(() => {
        if (!canvasRef.current || !data) return;
        if (chartRef.current) { chartRef.current.destroy(); }
        const ctx = canvasRef.current.getContext('2d');
        chartRef.current = new Chart(ctx, {
            type: 'line', data: { labels: data.labels, datasets: [{ label: 'Temperatura (°C)', data: data.data, fill: false, borderColor: '#3b82f6', tension: 0.2, pointRadius: isCompactMode ? 0 : 3 }] },
            options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false }, title: { display: true, text: title, font: { size: isCompactMode ? 12 : 16 }, color: textColor } }, scales: { x: { ticks: { maxTicksLimit: 8, color: textColor, font: {size: isCompactMode ? 8: 12} }, grid: { color: gridColor } }, y: { ticks: { color: textColor, font: {size: isCompactMode ? 8: 12} }, grid: { color: gridColor } } } }
        });
    }, [data, title, isDarkMode, isCompactMode]);
    return <div className={`relative ${isCompactMode ? 'h-56' : 'h-64'}`}><canvas ref={canvasRef}></canvas></div>;
};

const ProfileDropdown = ({ isOpen, onLogout, onNavigate }) => (
    <div className={`absolute right-0 mt-2 w-48 rounded-lg shadow-lg py-1 z-50 transition-all duration-200 transform ${isOpen ? 'scale-100 opacity-100' : 'scale-95 opacity-0 pointer-events-none'} bg-white dark:bg-slate-700 text-gray-800 dark:text-gray-200`}>
        <div className="px-4 py-2 text-sm font-semibold border-b border-gray-200 dark:border-slate-600">Usuário Logado</div>
        <button onClick={() => onNavigate('Settings')} className="w-full text-left block px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-slate-600">Configurações</button>
        <button onClick={onLogout} className="w-full text-left block px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-slate-600">Sair</button>
    </div>
);

const SidebarButton = ({ icon, label, isActive, onClick, isSidebarOpen }) => (
    <div className="relative group">
        <button onClick={onClick} className={`w-full flex items-center space-x-3 p-3 rounded-xl transition-colors duration-200 ${isActive ? 'bg-blue-600 text-white shadow-md' : 'text-gray-700 dark:text-slate-300 hover:bg-gray-200 dark:hover:bg-slate-700'}`}>
            {icon}
            <span className={`${!isSidebarOpen && 'hidden'}`}>{label}</span>
        </button>
        {!isSidebarOpen && (<div className="absolute left-full ml-4 px-2 py-1 bg-slate-700 text-white text-xs rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">{label}</div>)}
    </div>
);

// --- Páginas e Componentes com Lógica de Dados ---
const Dashboard = ({ isDarkMode, isCompactMode }) => {
    const [assets, setAssets] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [selectedAsset, setSelectedAsset] = useState(null);
    const [modalOpen, setModalOpen] = useState(false);
    const [tempData, setTempData] = useState({ labels: [], data: [] });
    const [timePeriod, setTimePeriod] = useState(48);

    const fetchData = () => {
        setLoading(true);
        setError(null);
        fetch(`${API_URL}/ativos`)
            .then(res => {
                if (!res.ok) { throw new Error('Falha na resposta da rede'); }
                return res.json();
            })
            .then(data => {
                setAssets(data);
                setLoading(false);
            })
            .catch(err => {
                setError("Falha ao carregar dados dos ativos. O backend está rodando?");
                setLoading(false);
                console.error(err);
            });
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleCardClick = (asset) => {
        setSelectedAsset(asset);
        setTimePeriod(48);
        setTempData({ labels: [], data: [] }); // Limpa dados antigos
        fetch(`${API_URL}/ativos/${asset.id}/temperaturas?hours=48`)
            .then(res => res.json())
            .then(data => setTempData(data))
            .catch(err => console.error(err));
        setModalOpen(true);
    };

    const handleTimePeriodChange = (hours) => {
        if (!selectedAsset) return;
        setTimePeriod(hours);
        setTempData({ labels: [], data: [] });
        fetch(`${API_URL}/ativos/${selectedAsset.id}/temperaturas?hours=${hours}`)
            .then(res => res.json())
            .then(data => setTempData(data))
            .catch(err => console.error(err));
    };

    if (loading) return <div className="p-8 text-center dark:text-white">Carregando dados do backend...</div>;
    if (error) return <div className="p-8 text-center text-red-500">{error}</div>;
    
    const activeAlertsCount = assets.filter(a => a.has_open_alert).length;
    const cardPadding = isCompactMode ? 'p-3' : 'p-6';
    const titleSize = isCompactMode ? 'text-lg' : 'text-xl';

    return (
      <div className={`p-4 md:p-8 w-full ${isCompactMode ? 'space-y-4' : 'space-y-8'}`}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className={`bg-white dark:bg-slate-800 rounded-2xl shadow-lg ${cardPadding} flex flex-col items-center justify-center transition-transform transform hover:scale-105`}><p className="text-sm text-gray-500 dark:text-slate-400">Total de Ativos</p><p className="text-4xl font-bold mt-2 text-blue-600 dark:text-blue-400">{assets.length}</p></div>
          <div className={`bg-white dark:bg-slate-800 rounded-2xl shadow-lg ${cardPadding} flex flex-col items-center justify-center transition-transform transform hover:scale-105 ${activeAlertsCount > 0 ? 'bg-red-50 dark:bg-red-900/20 ring-2 ring-red-500' : ''}`}><p className="text-sm text-gray-500 dark:text-slate-400">Alertas Ativos</p><p className="text-4xl font-bold mt-2 text-red-600 dark:text-red-400">{activeAlertsCount}</p></div>
        </div>
        
        <div>
          <h2 className={`${titleSize} font-semibold mb-4 text-gray-900 dark:text-gray-100`}>Visão Geral dos Ativos</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {assets.map(asset => (
              <div key={asset.id} className={`rounded-2xl shadow-lg cursor-pointer transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl ${asset.status === 'Alerta' ? 'bg-red-50 dark:bg-red-900/20 ring-2 ring-red-500' : 'bg-white dark:bg-slate-800'} ${cardPadding}`} onClick={() => handleCardClick(asset)}>
                <h3 className={`font-bold truncate ${asset.status === 'Alerta' ? 'text-red-700 dark:text-red-400' : 'text-gray-900 dark:text-gray-100'} ${isCompactMode ? 'text-base' : 'text-lg'}`}>{asset.identificacao}</h3>
                <p className={`text-sm text-gray-500 dark:text-slate-400 ${isCompactMode ? 'text-xs' : 'text-sm'}`}>{asset.espaco_nome}</p>
                <p className={`mt-2 font-semibold ${asset.status === 'Alerta' ? 'text-red-600 dark:text-red-400' : 'text-blue-600 dark:text-blue-400'} ${isCompactMode ? 'text-xl' : 'text-2xl'}`}>{typeof asset.temp === 'number' ? `${asset.temp}°C` : 'N/A'}</p>
                <span className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-semibold ${asset.status === 'Alerta' ? 'bg-red-200 text-red-800 dark:bg-red-500/20 dark:text-red-300' : asset.connection_status === 'online' ? 'bg-green-200 text-green-800 dark:bg-green-500/20 dark:text-green-300' : 'bg-yellow-200 text-yellow-800 dark:bg-yellow-500/20 dark:text-yellow-300'}`}>{asset.status} ({asset.connection_status})</span>
              </div>
            ))}
          </div>
        </div>

        {modalOpen && selectedAsset && (
            <div className="fixed inset-0 bg-black bg-opacity-70 z-50 flex items-center justify-center p-4" onClick={() => setModalOpen(false)}>
                <div className="bg-white dark:bg-slate-800 p-6 md:p-8 rounded-2xl shadow-lg w-full max-w-3xl transform transition-all duration-300" onClick={e => e.stopPropagation()}>
                    <h3 className="text-2xl font-bold mb-2 text-gray-900 dark:text-gray-100">{selectedAsset.identificacao}</h3>
                    <p className="text-sm text-gray-500 dark:text-slate-400 mb-4">ID: {selectedAsset.id}</p>
                    <div className="my-6"><LineChart data={tempData} title={`Temperatura nas Últimas ${timePeriod} horas`} isDarkMode={isDarkMode} /></div>
                    <div className="flex justify-end gap-2 text-sm">
                        <button onClick={() => handleTimePeriodChange(24)} className={`px-4 py-2 rounded-lg transition-colors ${timePeriod === 24 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-800 dark:bg-slate-700 dark:text-slate-200 hover:bg-gray-300 dark:hover:bg-slate-600'}`}>24h</button>
                        <button onClick={() => handleTimePeriodChange(48)} className={`px-4 py-2 rounded-lg transition-colors ${timePeriod === 48 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-800 dark:bg-slate-700 dark:text-slate-200 hover:bg-gray-300 dark:hover:bg-slate-600'}`}>48h</button>
                        <button onClick={() => handleTimePeriodChange(168)} className={`px-4 py-2 rounded-lg transition-colors ${timePeriod === 168 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-800 dark:bg-slate-700 dark:text-slate-200 hover:bg-gray-300 dark:hover:bg-slate-600'}`}>7 dias</button>
                    </div>
                </div>
            </div>
        )}
      </div>
    );
};

const Refrigerators = ({ isDarkMode, isCompactMode }) => {
    const [assets, setAssets] = useState([]);
    const [selectedAssetId, setSelectedAssetId] = useState(null);
    const [alertHistory, setAlertHistory] = useState([]);
    const [tempData, setTempData] = useState({ labels: [], data: [] });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Efeito para buscar a lista de todos os ativos para o dropdown
    useEffect(() => {
        fetch(`${API_URL}/ativos`)
            .then(res => res.json())
            .then(data => {
                if (data.length > 0) {
                    setAssets(data);
                    setSelectedAssetId(data[0].id); // Seleciona o primeiro por padrão
                } else {
                    setLoading(false);
                }
            })
            .catch(err => {
                setError("Falha ao carregar lista de ativos.");
                setLoading(false);
                console.error(err);
            });
    }, []);

    // Efeito para buscar os detalhes do ativo selecionado
    useEffect(() => {
        if (!selectedAssetId) return;

        setLoading(true);
        const alertPromise = fetch(`${API_URL}/ativos/${selectedAssetId}/alertas`).then(res => res.json());
        const tempPromise = fetch(`${API_URL}/ativos/${selectedAssetId}/temperaturas?hours=168`).then(res => res.json());

        Promise.all([alertPromise, tempPromise])
            .then(([alerts, temps]) => {
                setAlertHistory(alerts);
                setTempData(temps);
                setLoading(false);
            })
            .catch(err => {
                setError("Falha ao carregar detalhes do ativo.");
                setLoading(false);
                console.error(err);
            });
    }, [selectedAssetId]);

    const selectedAsset = assets.find(a => a.id === selectedAssetId);
    const padding = isCompactMode ? 'p-4' : 'p-6';
    const titleSize = isCompactMode ? 'text-lg' : 'text-xl';
    
    if (!selectedAsset && !loading) return <div className="p-8 text-center dark:text-white">Nenhum ativo encontrado.</div>;
    if (error) return <div className="p-8 text-center text-red-500">{error}</div>;

    return (
      <div className={`p-4 md:p-8 w-full ${isCompactMode ? 'space-y-4' : 'space-y-8'}`}>
        <div className="mb-6">
          <label htmlFor="refrigerator-select" className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-1">Selecione o Ativo</label>
          <select id="refrigerator-select"
            className="block w-full max-w-md p-2 text-base border-gray-300 dark:border-slate-600 focus:outline-none focus:ring-blue-500 focus:border-blue-500 rounded-md bg-white dark:bg-slate-700 text-gray-900 dark:text-gray-100"
            value={selectedAssetId || ''} onChange={(e) => setSelectedAssetId(parseInt(e.target.value))}>
            {assets.map(r => <option key={r.id} value={r.id}>{r.identificacao}</option>)}
          </select>
        </div>

        {loading ? <div className="text-center dark:text-white">Carregando detalhes...</div> : (
        <>
            <div className={`bg-white dark:bg-slate-800 rounded-2xl shadow-lg ${padding}`}>
              <h3 className={`${titleSize} font-bold mb-4 text-gray-900 dark:text-gray-100`}>Detalhes do Ativo</h3>
              <div className={`grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700 dark:text-slate-300 ${isCompactMode ? 'text-xs' : 'text-sm'}`}>
                <p><strong>Identificação:</strong> {selectedAsset.identificacao}</p>
                <p><strong>Modelo:</strong> {selectedAsset.marca_modelo}</p>
                <p><strong>Localização:</strong> {selectedAsset.espaco_nome}</p>
                <p><strong>Status:</strong> <span className={`font-semibold ${selectedAsset.status === 'Alerta' ? 'text-red-500' : 'text-green-500'}`}>{selectedAsset.status}</span></p>
                <p><strong>Conexão:</strong> <span className={`font-semibold ${selectedAsset.connection_status === 'online' ? 'text-green-500' : 'text-yellow-500'}`}>{selectedAsset.connection_status}</span></p>
              </div>
            </div>
             <div className={`bg-white dark:bg-slate-800 rounded-2xl shadow-lg ${padding}`}>
                 <h3 className={`${titleSize} font-bold mb-4 text-gray-900 dark:text-gray-100`}>Histórico de Temperatura (Última Semana)</h3>
                 <LineChart data={tempData} title={`Histórico de Temperatura - ${selectedAsset.identificacao}`} isDarkMode={isDarkMode} isCompactMode={isCompactMode} />
             </div>
            <div className={`bg-white dark:bg-slate-800 rounded-2xl shadow-lg ${padding}`}>
              <h3 className={`${titleSize} font-bold mb-4 text-gray-900 dark:text-gray-100`}>Histórico de Alertas</h3>
              {alertHistory.length > 0 ? (
                <ul className="space-y-2">
                  {alertHistory.map((alert) => (
                    <li key={alert.id} className={`bg-gray-100 dark:bg-slate-700 text-gray-800 dark:text-slate-200 rounded-lg text-sm ${isCompactMode ? 'p-2' : 'p-3'}`}>
                      <span className={`font-medium ${alert.nivel === 'critical' ? 'text-red-500' : 'text-yellow-500'}`}>[{alert.nivel.toUpperCase()}]:</span> {alert.titulo} em {new Date(alert.aberto_em).toLocaleString('pt-BR')}
                    </li>
                  ))}
                </ul>
              ) : <p className="text-gray-500 dark:text-slate-400">Nenhum alerta recente para este ativo.</p> }
            </div>
        </>
        )}
      </div>
    );
};

const ReportGenerator = ({ isModal = false, onClose }) => {
    const [assets, setAssets] = useState([]);
    const [loading, setLoading] = useState(true);

    const [selectedRefrigerators, setSelectedRefrigerators] = useState([]);
    const [reportName, setReportName] = useState('');
    const [reportType, setReportType] = useState('Relatório de Alerta');
    const [reportDate, setReportDate] = useState('');

    useEffect(() => {
        fetch(`${API_URL}/ativos`)
            .then(res => res.json())
            .then(data => {
                setAssets(data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Erro ao buscar ativos para o relatório:", err);
                setLoading(false);
            });
    }, []);

    const handleCheckboxChange = (assetId) => {
        setSelectedRefrigerators(prev =>
            prev.includes(assetId)
                ? prev.filter(id => id !== assetId)
                : [...prev, assetId]
        );
    };
    
    const handleGenerateReport = (e) => {
        e.preventDefault();
        try {
            const { jsPDF } = window.jspdf;
            const pdf = new jsPDF();

            const title = reportName || "Relatório do Sistema";
            const date = reportDate ? new Date(reportDate).toLocaleDateString('pt-BR', {timeZone: 'UTC'}) : new Date().toLocaleDateString('pt-BR');

            pdf.setFontSize(18);
            pdf.text(title, 105, 20, { align: 'center' });
            pdf.setFontSize(10);
            pdf.text(`Tipo de Relatório: ${reportType}`, 14, 35);
            pdf.text(`Data de Geração: ${date}`, 14, 42);

            let yPos = 60;

            if (selectedRefrigerators.length === 0) {
                pdf.text("Nenhuma geladeira selecionada.", 14, yPos);
            } else {
                pdf.setFontSize(12);
                pdf.text("Ativos Incluídos:", 14, yPos);
                yPos += 7;
                pdf.setFontSize(10);
                selectedRefrigerators.forEach(id => {
                    const asset = assets.find(f => f.id === id);
                    if (asset) {
                        pdf.text(`- ${asset.identificacao} (ID: ${id})`, 18, yPos);
                        yPos += 5;
                    }
                });
                yPos += 10;
            }

            // Adicione mais lógica de relatório aqui conforme necessário...

            pdf.save(`${(reportName || 'relatorio').replace(/\s+/g, '_')}.pdf`);

            if (onClose) {
                onClose();
            }
        } catch (error) {
            console.error("Erro ao gerar PDF:", error);
            alert("Não foi possível gerar o relatório. Verifique o console para mais detalhes.");
        }
    };

    return (
        <div className={`bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6 ${isModal ? 'w-full max-w-lg' : 'max-w-lg mx-auto'}`}>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">Gerar Relatório</h2>
                {isModal && <button onClick={onClose}><X className="w-6 h-6 text-gray-500 hover:text-gray-800 dark:hover:text-gray-200"/></button>}
            </div>
            <form className="space-y-4" onSubmit={handleGenerateReport}>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-2">Selecionar Ativos</label>
                  <div className="max-h-32 overflow-y-auto border border-gray-300 dark:border-slate-600 rounded-md p-2 space-y-2">
                      {loading ? <p className="text-sm text-gray-500">Carregando ativos...</p> : assets.map(r => (
                          <label key={r.id} className="flex items-center space-x-2 text-sm text-gray-800 dark:text-slate-200">
                              <input type="checkbox"
                                  checked={selectedRefrigerators.includes(r.id)}
                                  onChange={() => handleCheckboxChange(r.id)}
                                  className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                              />
                              <span>{r.identificacao}</span>
                          </label>
                      ))}
                  </div>
                </div>
                <div>
                    <label htmlFor="report-name" className="block text-sm font-medium text-gray-700 dark:text-slate-300">Nome do Relatório</label>
                    <input type="text" id="report-name" value={reportName} onChange={e => setReportName(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 dark:border-slate-600 rounded-md shadow-sm bg-white dark:bg-slate-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-blue-500 focus:border-blue-500" placeholder="Ex: Relatório Mensal - Setembro" />
                </div>
                <div>
                    <label htmlFor="report-type" className="block text-sm font-medium text-gray-700 dark:text-slate-300">Tipo de Relatório</label>
                    <select id="report-type" value={reportType} onChange={e => setReportType(e.target.value)} className="mt-1 block w-full p-2 border-gray-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-blue-500 focus:border-blue-500"><option>Relatório de Alerta</option><option>Histórico de Temperatura</option><option>Resumo Semanal</option></select>
                </div>
                <div>
                    <label htmlFor="report-date" className="block text-sm font-medium text-gray-700 dark:text-slate-300">Data do Relatório</label>
                    <input type="date" id="report-date" value={reportDate} onChange={e => setReportDate(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 dark:border-slate-600 rounded-md shadow-sm bg-white dark:bg-slate-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-blue-500 focus:border-blue-500" />
                </div>
                <button type="submit" className="w-full px-4 py-2 bg-blue-600 text-white font-medium rounded-md shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-offset-slate-800 transition-colors">Gerar e Baixar PDF</button>
            </form>
        </div>
    );
};

const Settings = ({ onSave, isCompactMode: initialCompactMode }) => {
    const [saveMessage, setSaveMessage] = useState('');
    const [activeTab, setActiveTab] = useState('conta');
    const [isCompact, setIsCompact] = useState(initialCompactMode);

    useEffect(() => {
        setIsCompact(initialCompactMode);
    }, [initialCompactMode]);

    const handleSave = () => {
      onSave({ isCompact });
      setSaveMessage('Configurações salvas com sucesso!');
      setTimeout(() => setSaveMessage(''), 3000);
    };
    
    const renderTabContent = () => {
        switch(activeTab) {
            case 'conta':
                return (
                    <div className="space-y-4">
                        <div><label htmlFor="user-name" className="block text-sm font-medium text-gray-700 dark:text-slate-300">Nome</label><input type="text" id="user-name" className="mt-1 block w-full px-3 py-2 border border-gray-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-700 text-gray-900 dark:text-gray-100" defaultValue="Usuário Logado" /></div>
                        <div><label htmlFor="user-email" className="block text-sm font-medium text-gray-700 dark:text-slate-300">E-mail</label><input type="email" id="user-email" className="mt-1 block w-full px-3 py-2 border border-gray-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-700 text-gray-900 dark:text-gray-100" defaultValue="usuario@lab.com" /></div>
                        <div><label htmlFor="user-password" className="block text-sm font-medium text-gray-700 dark:text-slate-300">Alterar Senha</label><input type="password" id="user-password" className="mt-1 block w-full px-3 py-2 border border-gray-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-700 text-gray-900 dark:text-gray-100" placeholder="Nova senha" /></div>
                    </div>
                );
            case 'notificacoes':
                return (
                    <div className="space-y-4">
                        <div><label htmlFor="notification-time" className="block text-sm font-medium text-gray-700 dark:text-slate-300">Frequência de Notificação</label><select id="notification-time" className="mt-1 block w-full p-2 border-gray-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-700 text-gray-900 dark:text-gray-100"><option>Imediatamente</option><option>A cada 5 minutos</option><option>A cada 30 minutos</option></select></div>
                        <div><label htmlFor="additional-email" className="block text-sm font-medium text-gray-700 dark:text-slate-300">E-mail Adicional para Alertas</label><input type="email" id="additional-email" className="mt-1 block w-full px-3 py-2 border border-gray-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-700 text-gray-900 dark:text-gray-100" placeholder="colega@lab.com" /></div>
                    </div>
                );
            case 'preferencias':
                return (
                     <div className="space-y-4">
                         <div>
                             <span className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-1">Modo de Visualização</span>
                             <div className="flex items-center space-x-4">
                                 <label className="flex items-center"><input type="radio" name="view-mode" value="default" checked={!isCompact} onChange={() => setIsCompact(false)} className="h-4 w-4 text-blue-600 border-gray-300" /><span className="ml-2 text-sm text-gray-700 dark:text-slate-300">Padrão</span></label>
                                 <label className="flex items-center"><input type="radio" name="view-mode" value="compact" checked={isCompact} onChange={() => setIsCompact(true)} className="h-4 w-4 text-blue-600 border-gray-300" /><span className="ml-2 text-sm text-gray-700 dark:text-slate-300">Compacto</span></label>
                             </div>
                         </div>
                     </div>
                );
            default: return null;
        }
    };
    
    return (
      <div className="p-4 md:p-8 w-full">
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6 max-w-2xl mx-auto">
          <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-gray-100">Configurações</h2>
          {saveMessage && (<div className="my-4 p-3 bg-green-100 text-green-800 dark:bg-green-500/20 dark:text-green-300 rounded-lg transition-opacity duration-300">{saveMessage}</div>)}
          <div className="border-b border-gray-200 dark:border-slate-700">
              <nav className="-mb-px flex space-x-6" aria-label="Tabs">
                  <button onClick={() => setActiveTab('conta')} className={`${activeTab === 'conta' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-slate-400 dark:hover:text-slate-300'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}>Conta</button>
                  <button onClick={() => setActiveTab('notificacoes')} className={`${activeTab === 'notificacoes' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-slate-400 dark:hover:text-slate-300'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}>Notificações</button>
                  <button onClick={() => setActiveTab('preferencias')} className={`${activeTab === 'preferencias' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-slate-400 dark:hover:text-slate-300'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}>Preferências</button>
              </nav>
          </div>
          <div className="py-6">{renderTabContent()}</div>
          <div className="mt-8 flex justify-end">
            <button type="button" onClick={handleSave} className="px-6 py-2 bg-blue-600 text-white font-medium rounded-md shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-offset-slate-800 transition-colors">Salvar Configurações</button>
          </div>
        </div>
      </div>
    );
};

const LoginPage = ({ onLoginSuccess, onNavigate }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleLogin = (e) => {
        e.preventDefault();
        // A lógica de login real chamaria sua API aqui
        if (email === "usuario@lab.com" && password === "senha123") {
            onLoginSuccess();
        } else {
            setError("E-mail ou senha inválidos.");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-slate-900">
            <div className="w-full max-w-md p-8 space-y-8 bg-white dark:bg-slate-800 rounded-2xl shadow-lg">
                <div className="mx-auto h-12 w-auto flex justify-center">
                    <img src={criviaBrancoLogoBase64} alt="Crivia Logo" className="h-10 hidden dark:block"/>
                    <img src={criviaPretoLogoBase64} alt="Crivia Logo" className="h-10 dark:hidden"/>
                </div>
                <form className="mt-8 space-y-6" onSubmit={handleLogin}>
                    {error && <p className="text-center text-red-500">{error}</p>}
                    <div className="rounded-md shadow-sm -space-y-px">
                        <div><input type="email" required className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 dark:border-slate-600 placeholder-gray-500 text-gray-900 dark:text-gray-100 bg-white dark:bg-slate-700 rounded-t-md focus:outline-none focus:ring-blue-500 focus:border-blue-500" placeholder="E-mail" value={email} onChange={e => setEmail(e.target.value)} /></div>
                        <div><input type="password" required className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 dark:border-slate-600 placeholder-gray-500 text-gray-900 dark:text-gray-100 bg-white dark:bg-slate-700 rounded-b-md focus:outline-none focus:ring-blue-500 focus:border-blue-500" placeholder="Senha" value={password} onChange={e => setPassword(e.target.value)} /></div>
                    </div>
                    <div><button type="submit" className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-offset-slate-800">Entrar</button></div>
                </form>
                <p className="mt-2 text-center text-sm text-gray-600 dark:text-slate-400">Não tem uma conta?{' '}<button onClick={() => onNavigate('register')} className="font-medium text-blue-600 hover:text-blue-500">Cadastre-se com um convite</button></p>
            </div>
        </div>
    );
};

const RegisterPage = ({ onRegisterSuccess, onNavigate }) => {
    const [step, setStep] = useState(1);
    const [inviteCode, setInviteCode] = useState('');
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const VALID_INVITE_CODE = "LAB-2025";

    const handleValidateCode = (e) => {
        e.preventDefault();
        if (inviteCode === VALID_INVITE_CODE) {
            setStep(2);
            setError('');
        } else {
            setError('Código de convite inválido.');
        }
    };
    
    const handleRegister = (e) => {
        e.preventDefault();
        // A lógica de registro real chamaria sua API aqui
        if(name && email && password) {
            onRegisterSuccess();
        } else {
            setError('Por favor, preencha todos os campos.');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-slate-900">
            <div className="w-full max-w-md p-8 space-y-8 bg-white dark:bg-slate-800 rounded-2xl shadow-lg">
                {step === 1 ? (
                    <>
                        <h2 className="text-2xl font-bold text-center text-gray-900 dark:text-gray-100">Cadastro - Passo 1 de 2</h2>
                        <form className="mt-8 space-y-6" onSubmit={handleValidateCode}>
                            <p className="text-center text-sm text-gray-600 dark:text-slate-300">Insira o código do convite para prosseguir.</p>
                            {error && <p className="text-center text-red-500">{error}</p>}
                            <div><input type="text" required className="appearance-none rounded-md relative block w-full px-3 py-2 border border-gray-300 dark:border-slate-600 placeholder-gray-500 text-gray-900 dark:text-gray-100 bg-white dark:bg-slate-700 focus:outline-none focus:ring-blue-500 focus:border-blue-500" placeholder="Código do Convite" value={inviteCode} onChange={e => setInviteCode(e.target.value)} /></div>
                            <div><button type="submit" className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700">Validar Código</button></div>
                        </form>
                    </>
                ) : (
                    <>
                        <h2 className="text-2xl font-bold text-center text-gray-900 dark:text-gray-100">Cadastro - Passo 2 de 2</h2>
                        <form className="mt-8 space-y-6" onSubmit={handleRegister}>
                            {error && <p className="text-center text-red-500">{error}</p>}
                            <div className="rounded-md shadow-sm -space-y-px">
                                <div><input type="text" placeholder="Nome Completo" required className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-gray-100 rounded-t-md focus:outline-none focus:ring-blue-500" value={name} onChange={e => setName(e.target.value)} /></div>
                                <div><input type="email" placeholder="E-mail" required className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-blue-500" value={email} onChange={e => setEmail(e.target.value)} /></div>
                                <div><input type="password" placeholder="Senha" required className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-gray-100 rounded-b-md focus:outline-none focus:ring-blue-500" value={password} onChange={e => setPassword(e.target.value)} /></div>
                            </div>
                            <div><button type="submit" className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700">Finalizar Cadastro</button></div>
                        </form>
                    </>
                )}
                <p className="mt-2 text-center text-sm text-gray-600 dark:text-slate-400">Já tem uma conta?{' '}<button onClick={() => onNavigate('login')} className="font-medium text-blue-600 hover:text-blue-500">Faça login</button></p>
            </div>
        </div>
    );
};

const App = () => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [authPage, setAuthPage] = useState('login');
    const [currentPage, setCurrentPage] = useState('Dashboard');
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const [isDarkMode, setIsDarkMode] = useState(() => localStorage.getItem('theme') === 'dark');
    const [isCompactMode, setIsCompactMode] = useState(() => localStorage.getItem('compactMode') === 'true');
    const [isExporting, setIsExporting] = useState(false);
    const [showUpdatePopup, setShowUpdatePopup] = useState(false);
    const [isReportModalOpen, setIsReportModalOpen] = useState(false);

    useEffect(() => {
        const root = window.document.documentElement;
        if (isDarkMode) {
            root.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        } else {
            root.classList.remove('dark');
            localStorage.setItem('theme', 'light');
        }
    }, [isDarkMode]);
    
    const handleExportPDF = () => {
        const { jsPDF } = window.jspdf;
        const content = document.getElementById('exportable-content');
        if (!content) return;
        setIsExporting(true);
        html2canvas(content, { useCORS: true, backgroundColor: isDarkMode ? '#0f172a' : '#f1f5f9', scale: 2 })
        .then(canvas => {
            const imgData = canvas.toDataURL('image/png');
            const pdf = new jsPDF({ orientation: 'landscape', unit: 'px', format: [canvas.width, canvas.height] });
            pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
            pdf.save(`relatorio_${currentPage.toLowerCase()}_${new Date().toLocaleDateString('pt-BR').replace(/\//g, '-')}.pdf`);
            setIsExporting(false);
        });
    };
    
    const handleRefresh = () => {
        setShowUpdatePopup(true);
        setTimeout(() => setShowUpdatePopup(false), 2000);
    };
    
    const handleSaveSettings = (settings) => {
        setIsCompactMode(settings.isCompact);
        localStorage.setItem('compactMode', settings.isCompact);
    };

    const renderPage = () => {
        const pages = {
            Dashboard: <Dashboard isDarkMode={isDarkMode} isCompactMode={isCompactMode} />,
            Refrigerators: <Refrigerators isDarkMode={isDarkMode} isCompactMode={isCompactMode} />,
            Reports: <Reports />,
            Settings: <Settings onSave={handleSaveSettings} isCompactMode={isCompactMode} />,
        };
        return pages[currentPage] || <Dashboard isDarkMode={isDarkMode} isCompactMode={isCompactMode} />;
    };

    if (!isAuthenticated) {
        if (authPage === 'login') {
            return <LoginPage onLoginSuccess={() => setIsAuthenticated(true)} onNavigate={setAuthPage} />;
        }
        return <RegisterPage onRegisterSuccess={() => setIsAuthenticated(true)} onNavigate={setAuthPage} />;
    }

    return (
      <div className="flex h-screen bg-gray-100 dark:bg-slate-900 font-sans relative">
         {showUpdatePopup && (
           <div className="absolute top-5 right-5 bg-green-500 text-white text-sm font-bold px-4 py-2 rounded-lg shadow-lg z-50 animate-pulse">
               Dados atualizados!
           </div>
         )}
         {isReportModalOpen && (
           <div className="fixed inset-0 bg-black bg-opacity-70 z-50 flex items-center justify-center p-4">
               <ReportGenerator isModal={true} onClose={() => setIsReportModalOpen(false)} />
           </div>
         )}
        <div className={`flex-shrink-0 flex flex-col p-4 space-y-4 shadow-lg transition-all duration-300 ${isSidebarOpen ? 'w-64' : 'w-20'} bg-white dark:bg-slate-800`}>
          <div className="flex-shrink-0 flex items-center justify-between p-2">
            {isSidebarOpen && 
                <button onClick={() => setCurrentPage('Dashboard')} className="h-10">
                    <img src={criviaBrancoLogoBase64} alt="Crivia Logo" className="h-8 hidden dark:block"/>
                    <img src={criviaPretoLogoBase64} alt="Crivia Logo" className="h-8 dark:hidden"/>
                </button>
            }
            <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className={`p-2 rounded-full text-gray-600 dark:text-slate-300 hover:bg-gray-200 dark:hover:bg-slate-700 transition-colors ${!isSidebarOpen && 'mx-auto'}`}>
              {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
          <nav className="flex-1 space-y-2">
            <SidebarButton icon={<Home className={`${!isSidebarOpen && 'mx-auto'}`} />} label="Dashboard" isActive={currentPage === 'Dashboard'} onClick={() => setCurrentPage('Dashboard')} isSidebarOpen={isSidebarOpen} />
            <SidebarButton icon={<Thermometer className={`${!isSidebarOpen && 'mx-auto'}`} />} label="Geladeiras" isActive={currentPage === 'Refrigerators'} onClick={() => setCurrentPage('Refrigerators')} isSidebarOpen={isSidebarOpen} />
            <SidebarButton icon={<FileText className={`${!isSidebarOpen && 'mx-auto'}`} />} label="Relatórios" isActive={currentPage === 'Reports'} onClick={() => setCurrentPage('Reports')} isSidebarOpen={isSidebarOpen} />
            <SidebarButton icon={<SettingsIcon className={`${!isSidebarOpen && 'mx-auto'}`} />} label="Configurações" isActive={currentPage === 'Settings'} onClick={() => setCurrentPage('Settings')} isSidebarOpen={isSidebarOpen} />
          </nav>
        </div>
        <div className="flex-1 flex flex-col overflow-y-auto">
          <header className="sticky top-0 z-40 p-4 flex items-center justify-between bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm shadow-md text-gray-600 dark:text-slate-300">
            <div className="relative flex-1 max-w-sm"><Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" /><input type="text" className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-slate-600 rounded-full bg-white dark:bg-slate-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Pesquisar..." /></div>
            <div className="flex items-center space-x-2 md:space-x-4">
              <button onClick={handleRefresh} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-slate-700 transition-colors"><RefreshCw className="w-5 h-5" /></button>
              <button onClick={() => setIsReportModalOpen(true)} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-slate-700 transition-colors"><FilePlus className="w-5 h-5" /></button>
              <button onClick={handleExportPDF} disabled={isExporting} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-slate-700 transition-colors disabled:opacity-50 disabled:cursor-wait"><FileDown className="w-5 h-5" /></button>
              <button onClick={() => setIsDarkMode(!isDarkMode)} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-slate-700 transition-colors">{isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}</button>
              <div className="relative">
                <button onClick={() => setIsProfileOpen(!isProfileOpen)} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-slate-700 transition-colors"><User className="w-5 h-5" /></button>
                <ProfileDropdown isOpen={isProfileOpen} onLogout={() => setIsAuthenticated(false)} onNavigate={(page) => {setCurrentPage(page); setIsProfileOpen(false);}} />
              </div>
            </div>
          </header>
          <main id="exportable-content" className="flex-1">{renderPage()}</main>
           <footer className="p-2 text-center text-xs text-gray-500 dark:text-slate-400 bg-white/80 dark:bg-slate-800/80">Sistema de Monitoramento Online | Última atualização: {new Date().toLocaleTimeString('pt-BR')}</footer>
        </div>
      </div>
    );
};


const container = document.getElementById('root');
const root = createRoot(container);
root.render(<App />);