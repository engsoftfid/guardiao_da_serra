import React from 'react';
import { 
  LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell 
} from 'recharts';
import { AlertTriangle, CheckCircle, Activity, Thermometer, Clock } from 'lucide-react';

// Dados simulados
const DADOS_PRODUCAO = [
  { hora: '06:00', saida: 120, meta: 140 },
  { hora: '08:00', saida: 135, meta: 140 },
  { hora: '10:00', saida: 145, meta: 140 },
  { hora: '12:00', saida: 138, meta: 140 },
  { hora: '14:00', saida: 110, meta: 140 }, // Queda
  { hora: '16:00', saida: 130, meta: 140 },
  { hora: '18:00', saida: 142, meta: 140 },
];

const ESTATISTICAS_ERROS = [
  { nome: 'Trincas', valor: 12 },
  { nome: 'Dimensão', valor: 8 },
  { nome: 'Solda', valor: 5 },
  { nome: 'Coloração', valor: 2 },
];

const CORES_GRAFICO = ['#be123c', '#e11d48', '#f97316', '#a78bfa']; // Tons Vinho e Laranja industrial

const StatCard = ({ titulo, valor, subtexto, icon: Icon, cor }: any) => (
  <div className="bg-slate-900/80 border border-slate-800/60 rounded-xl p-6 shadow-sm hover:border-wine-500/30 transition-all backdrop-blur-sm">
    <div className="flex items-center justify-between mb-4">
      <div className={`p-3 rounded-lg ${cor} bg-opacity-10 border border-white/5`}>
        <Icon className={`${cor.replace('bg-', 'text-')}`} size={24} />
      </div>
      <span className="text-wine-400 text-xs font-mono font-bold tracking-wider">AO VIVO</span>
    </div>
    <h3 className="text-3xl font-bold text-white mb-1">{valor}</h3>
    <p className="text-slate-400 text-sm font-medium">{titulo}</p>
    <p className="text-slate-500 text-xs mt-2">{subtexto}</p>
  </div>
);

export const Dashboard = () => {
  return (
    <div className="space-y-6">
      {/* Grade de Estatísticas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          titulo="Eficiência Diária" 
          valor="92.4%" 
          subtexto="+2.1% em relação a ontem" 
          icon={Activity} 
          cor="bg-emerald-600" 
        />
        <StatCard 
          titulo="Alertas Ativos" 
          valor="3" 
          subtexto="1 Crítico requer atenção" 
          icon={AlertTriangle} 
          cor="bg-wine-500" 
        />
        <StatCard 
          titulo="Temp. Média Fornos" 
          valor="1,420°C" 
          subtexto="Forno 3 estável" 
          icon={Thermometer} 
          cor="bg-orange-500" 
        />
        <StatCard 
          titulo="Tempo de Atividade" 
          valor="14h 20m" 
          subtexto="Desde a última manutenção" 
          icon={Clock} 
          cor="bg-grape-500" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Gráfico Principal */}
        <div className="lg:col-span-2 bg-slate-900/80 border border-slate-800/60 rounded-xl p-6 backdrop-blur-sm">
          <h2 className="text-lg font-semibold text-white mb-6 flex items-center">
            <span className="w-1 h-6 bg-wine-500 rounded mr-3"></span>
            Produção vs Meta
          </h2>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={DADOS_PRODUCAO}>
                <defs>
                  <linearGradient id="colorOutput" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#be123c" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#be123c" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="hora" stroke="#64748b" tick={{fontSize: 12}} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" tick={{fontSize: 12}} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#881337', color: '#fff' }}
                />
                <Area type="monotone" dataKey="saida" stroke="#be123c" strokeWidth={3} fillOpacity={1} fill="url(#colorOutput)" />
                <Line type="monotone" dataKey="meta" stroke="#64748b" strokeWidth={2} strokeDasharray="5 5" dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Gráfico Secundário */}
        <div className="bg-slate-900/80 border border-slate-800/60 rounded-xl p-6 backdrop-blur-sm">
          <h2 className="text-lg font-semibold text-white mb-6 flex items-center">
             <span className="w-1 h-6 bg-grape-500 rounded mr-3"></span>
             Defeitos (Hoje)
          </h2>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ESTATISTICAS_ERROS} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" horizontal={true} vertical={false} />
                <XAxis type="number" stroke="#64748b" hide />
                <YAxis dataKey="nome" type="category" stroke="#94a3b8" width={80} tick={{fontSize: 11}} tickLine={false} axisLine={false} />
                <Tooltip cursor={{fill: 'transparent'}} contentStyle={{ backgroundColor: '#0f172a', borderColor: '#881337', color: '#fff' }} />
                <Bar dataKey="valor" radius={[0, 4, 4, 0]} barSize={20}>
                  {ESTATISTICAS_ERROS.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={CORES_GRAFICO[index % CORES_GRAFICO.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Lista de Alertas Recentes */}
      <div className="bg-slate-900/80 border border-slate-800/60 rounded-xl overflow-hidden backdrop-blur-sm">
        <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-slate-900/50">
          <h2 className="text-lg font-semibold text-white flex items-center">
            <AlertTriangle className="mr-2 text-wine-500" size={20} />
            Alertas Recentes do Sistema
          </h2>
          <button className="text-sm text-wine-400 hover:text-wine-300 transition-colors">Ver Todos</button>
        </div>
        <div className="p-0">
            {[1, 2, 3].map((i) => (
               <div key={i} className="flex items-center p-4 border-b border-slate-800 hover:bg-wine-900/10 transition-colors last:border-0">
                 <div className="w-10 h-10 rounded-full bg-wine-500/10 flex items-center justify-center text-wine-500 mr-4 border border-wine-500/20">
                    <AlertTriangle size={18} />
                 </div>
                 <div className="flex-1">
                    <h4 className="text-white font-medium text-sm">Anomalia Térmica Detectada</h4>
                    <p className="text-slate-500 text-xs">Câmera 04 - Laminação B</p>
                 </div>
                 <div className="text-right">
                    <span className="text-xs text-slate-400 block">10:42</span>
                    <span className="text-[10px] bg-wine-500/20 text-wine-400 px-2 py-0.5 rounded uppercase font-bold tracking-wider border border-wine-500/20">Alta</span>
                 </div>
               </div>
            ))}
        </div>
      </div>
    </div>
  );
};