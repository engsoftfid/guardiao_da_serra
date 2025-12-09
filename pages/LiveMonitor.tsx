import React, { useState } from 'react';
import { CameraFeed, CameraStatus } from '../types';
import { Camera, AlertCircle, Eye, Activity } from 'lucide-react';
import { analyzeFrame } from '../services/geminiService';

// Câmeras Simuladas
const CAMERAS_MOCK: CameraFeed[] = [
  { id: 'cam-01', name: 'Entrada Forno', location: 'Zona A', status: CameraStatus.ONLINE, thumbnailUrl: 'https://picsum.photos/id/201/800/600' },
  { id: 'cam-02', name: 'Laminação', location: 'Zona B', status: CameraStatus.ONLINE, thumbnailUrl: 'https://picsum.photos/id/202/800/600' },
  { id: 'cam-03', name: 'Resfriamento', location: 'Zona C', status: CameraStatus.MAINTENANCE, thumbnailUrl: 'https://picsum.photos/id/203/800/600' },
  { id: 'cam-04', name: 'Esteira QA', location: 'Zona D', status: CameraStatus.ONLINE, thumbnailUrl: 'https://picsum.photos/id/204/800/600' },
];

export const LiveMonitor = () => {
  const [cameraSelecionada, setCameraSelecionada] = useState<CameraFeed | null>(null);
  const [analisando, setAnalisando] = useState(false);
  const [resultadoAnalise, setResultadoAnalise] = useState<string | null>(null);

  const getBase64FromUrl = async (url: string): Promise<string> => {
    const data = await fetch(url);
    const blob = await data.blob();
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.readAsDataURL(blob);
      reader.onloadend = () => {
        const base64data = reader.result as string;
        resolve(base64data);
      }
    });
  }

  const handleAnalyze = async () => {
    if (!cameraSelecionada) return;
    setAnalisando(true);
    setResultadoAnalise(null);

    try {
        const base64 = await getBase64FromUrl(cameraSelecionada.thumbnailUrl);
        // Prompt em PT-BR
        const result = await analyzeFrame(base64, "Inspecione este quadro da linha de produção metalúrgica. Identifique potenciais defeitos, trincas ou problemas de segurança.");
        setResultadoAnalise(result);
    } catch (e) {
        setResultadoAnalise("Erro ao analisar imagem.");
    } finally {
        setAnalisando(false);
    }
  };

  const handleSendReport = () => {
    const btn = document.getElementById('report-btn');
    if (btn) {
        btn.innerHTML = 'Relatório Enviado!';
        btn.classList.remove('bg-slate-800', 'border-slate-600');
        btn.classList.add('bg-green-600', 'border-green-500');
        setTimeout(() => {
            btn.innerHTML = 'Enviar E-mail ao Gerente';
            btn.classList.remove('bg-green-600', 'border-green-500');
            btn.classList.add('bg-slate-800', 'border-slate-600');
        }, 2000);
    }
  }

  return (
    <div className="h-full flex flex-col space-y-6">
      
      {/* Visão da Câmera Ativa (Grande) */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6 min-h-0">
        
        {/* Visão Principal */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-xl overflow-hidden flex flex-col relative group shadow-2xl">
          <div className="absolute top-4 left-4 z-10 bg-wine-900/80 backdrop-blur px-3 py-1 rounded text-white text-xs font-mono flex items-center border border-wine-500/30">
            <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse mr-2"></span>
            GRAVANDO AO VIVO
          </div>
          
          <div className="flex-1 bg-black relative flex items-center justify-center">
             {cameraSelecionada ? (
                 <img 
                    src={cameraSelecionada.thumbnailUrl} 
                    alt="Live Feed" 
                    className="w-full h-full object-cover opacity-90"
                 />
             ) : (
                 <div className="text-slate-500 flex flex-col items-center">
                    <Camera size={48} className="mb-4 text-slate-700" />
                    <p>Selecione uma câmera para visualizar</p>
                 </div>
             )}
             
             {/* Overlay de Análise */}
             {analisando && (
                 <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center z-20 backdrop-blur-sm">
                     <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-wine-500 mb-4"></div>
                     <p className="text-wine-400 font-mono animate-pulse tracking-widest">IA ANALISANDO...</p>
                 </div>
             )}
          </div>

          <div className="h-16 bg-slate-900 border-t border-slate-800 flex items-center justify-between px-6">
              <div>
                  <h3 className="text-white font-medium">{cameraSelecionada?.name || 'Nenhuma Câmera'}</h3>
                  <p className="text-slate-400 text-xs">{cameraSelecionada?.location || '--'}</p>
              </div>
              <button 
                onClick={handleAnalyze}
                disabled={!cameraSelecionada || analisando}
                className={`flex items-center space-x-2 px-6 py-2 rounded-full font-medium transition-all shadow-lg ${
                    !cameraSelecionada ? 'bg-slate-800 text-slate-600 cursor-not-allowed' :
                    'bg-gradient-to-r from-wine-600 to-wine-500 hover:from-wine-500 hover:to-wine-400 text-white shadow-wine-900/40'
                }`}
              >
                  <Eye size={18} />
                  <span>Analisar Frame</span>
              </button>
          </div>
        </div>

        {/* Sidebar de Análise IA */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 flex flex-col overflow-hidden shadow-xl">
            <div className="flex items-center space-x-2 mb-6 text-slate-100 border-b border-slate-800 pb-4">
                <Activity className="text-wine-500" />
                <h2 className="font-semibold">Diagnóstico Inteligente</h2>
            </div>
            
            <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
                {resultadoAnalise ? (
                    <div className="space-y-4">
                        <div className="p-4 bg-slate-800/50 rounded-lg border border-slate-700">
                            <h4 className="text-xs font-bold text-wine-400 uppercase mb-2 tracking-wider">Observação</h4>
                            <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-wrap">{resultadoAnalise}</p>
                        </div>
                        
                        <div className="p-4 bg-wine-900/20 border border-wine-900/50 rounded-lg">
                            <h4 className="flex items-center text-wine-400 font-bold text-sm mb-2">
                                <AlertCircle size={16} className="mr-2" />
                                Ação Recomendada
                            </h4>
                            <ul className="text-xs text-wine-200/80 space-y-2 list-disc list-inside">
                                <li>Verificar temperatura da superfície manualmente.</li>
                                <li>Checar calibração de velocidade.</li>
                                <li>Registrar incidente no sistema de qualidade.</li>
                            </ul>
                        </div>

                        <button 
                            id="report-btn"
                            onClick={handleSendReport}
                            className="w-full py-3 bg-slate-800 hover:bg-slate-700 text-white text-sm font-medium rounded-lg transition-colors border border-slate-600 mt-4"
                        >
                            Enviar E-mail ao Gerente
                        </button>
                    </div>
                ) : (
                    <div className="h-full flex flex-col items-center justify-center text-slate-600 text-center p-6">
                        <Activity size={48} className="mb-4 opacity-20 text-wine-500" />
                        <p className="text-sm">Execute a análise no frame atual para detectar defeitos ou anomalias.</p>
                    </div>
                )}
            </div>
        </div>

      </div>

      {/* Thumbnails */}
      <div className="h-40 grid grid-cols-2 md:grid-cols-4 gap-4">
        {CAMERAS_MOCK.map((cam) => (
            <div 
                key={cam.id}
                onClick={() => setCameraSelecionada(cam)}
                className={`relative rounded-xl overflow-hidden cursor-pointer border-2 transition-all shadow-lg ${
                    cameraSelecionada?.id === cam.id ? 'border-wine-500 ring-2 ring-wine-500/20 scale-[1.02]' : 'border-slate-800 opacity-70 hover:opacity-100 hover:border-slate-600'
                }`}
            >
                <img src={cam.thumbnailUrl} alt={cam.name} className="w-full h-full object-cover" />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-slate-950/90 to-transparent p-3">
                    <p className="text-white text-sm font-medium">{cam.name}</p>
                    <div className="flex items-center space-x-2 mt-1">
                        <span className={`w-2 h-2 rounded-full ${cam.status === 'ONLINE' ? 'bg-green-500' : 'bg-yellow-500'}`}></span>
                        <span className="text-slate-300 text-[10px]">{cam.status}</span>
                    </div>
                </div>
            </div>
        ))}
      </div>
    </div>
  );
};