import React, { useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Cctv, 
  Bot, 
  AlertTriangle, 
  Menu, 
  X, 
  Bell, 
  User,
  Settings,
  Mountain // Usando um ícone de montanha para representar a Serra se disponível, ou fallback
} from 'lucide-react';

const SidebarItem = ({ to, icon: Icon, label }: { to: string, icon: any, label: string }) => {
  return (
    <NavLink 
      to={to} 
      className={({ isActive }) => 
        `flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors mb-1 ${
          isActive 
            ? 'bg-wine-600 text-white shadow-lg shadow-wine-900/50 border border-wine-500' 
            : 'text-slate-400 hover:bg-wine-900/30 hover:text-white'
        }`
      }
    >
      <Icon size={20} />
      <span className="font-medium">{label}</span>
    </NavLink>
  );
};

export const Layout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const location = useLocation();

  const getPageTitle = () => {
    switch(location.pathname) {
      case '/': return 'Painel Executivo';
      case '/live': return 'Monitoramento em Tempo Real';
      case '/ai-analyst': return 'Analista IA Guardião';
      case '/alerts': return 'Relatórios de Incidentes';
      default: return 'Guardião da Serra';
    }
  };

  return (
    <div className="flex h-screen bg-slate-950 overflow-hidden">
      {/* Sidebar com tons de Vinho Escuro */}
      <aside 
        className={`${
          sidebarOpen ? 'w-64' : 'w-20'
        } bg-slate-900/95 border-r border-wine-900/30 transition-all duration-300 flex flex-col z-20 shadow-2xl`}
      >
        <div className="h-16 flex items-center justify-between px-4 border-b border-wine-900/30 bg-gradient-to-r from-slate-900 to-wine-900/20">
          {sidebarOpen && (
            <div className="flex items-center space-x-2 text-wine-500 font-bold text-lg tracking-tight">
              <Mountain size={24} />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-wine-400 to-grape-400">
                Guardião
              </span>
            </div>
          )}
          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-1.5 rounded-md hover:bg-wine-900/40 text-slate-400 hover:text-white ml-auto"
          >
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto py-6 px-3">
          <SidebarItem to="/" icon={LayoutDashboard} label={sidebarOpen ? "Painel Geral" : ""} />
          <SidebarItem to="/live" icon={Cctv} label={sidebarOpen ? "Câmeras" : ""} />
          <SidebarItem to="/ai-analyst" icon={Bot} label={sidebarOpen ? "Analista IA" : ""} />
          <SidebarItem to="/alerts" icon={AlertTriangle} label={sidebarOpen ? "Alertas" : ""} />
        </nav>

        <div className="p-4 border-t border-wine-900/30 bg-slate-900/50">
          <div className={`flex items-center ${sidebarOpen ? 'space-x-3' : 'justify-center'}`}>
             <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-wine-600 to-grape-600 flex items-center justify-center text-xs font-bold text-white border border-wine-400">
               GP
             </div>
             {sidebarOpen && (
               <div>
                 <p className="text-sm text-white font-medium">Gerente de Planta</p>
                 <p className="text-xs text-slate-500">Caxias do Sul - RS</p>
               </div>
             )}
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-full relative overflow-hidden bg-slate-950">
        {/* Header */}
        <header className="h-16 bg-slate-900/80 backdrop-blur-md border-b border-wine-900/20 flex items-center justify-between px-8 z-10">
          <h1 className="text-xl font-semibold text-slate-100">{getPageTitle()}</h1>
          
          <div className="flex items-center space-x-6">
            <div className="relative group">
              <span className="absolute top-0 right-0 w-2 h-2 bg-wine-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(190,18,60,0.8)]"></span>
              <Bell className="text-slate-400 group-hover:text-wine-400 cursor-pointer transition-colors" size={20} />
            </div>
            <Settings className="text-slate-400 hover:text-wine-400 cursor-pointer transition-colors" size={20} />
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto p-8 relative">
           {/* Decorative background element for regional vibe */}
           <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-wine-900/10 rounded-full blur-3xl pointer-events-none -translate-y-1/2 translate-x-1/2"></div>
           <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-grape-900/10 rounded-full blur-3xl pointer-events-none translate-y-1/2 -translate-x-1/2"></div>
           
           <div className="relative z-10">
             <Outlet />
           </div>
        </main>
      </div>
    </div>
  );
};