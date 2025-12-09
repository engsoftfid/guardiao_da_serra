import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Trash2, Sparkles } from 'lucide-react';
import { ChatMessage } from '../types';
import { sendChatMessage } from '../services/geminiService';

export const AIAnalyst = () => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      text: "Olá. Sou o Analista IA do Guardião da Serra. Posso consultar bancos de dados de produção, explicar códigos de erro ou redigir relatórios gerenciais para as plantas de Caxias do Sul. Como posso ajudar?",
      timestamp: new Date()
    }
  ]);
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
        const history = messages.map(m => ({ role: m.role, text: m.text }));
        const responseText = await sendChatMessage(userMsg.text, history);

        const aiMsg: ChatMessage = {
            id: (Date.now() + 1).toString(),
            role: 'model',
            text: responseText,
            timestamp: new Date()
        };
        setMessages(prev => [...prev, aiMsg]);
    } catch (e) {
        console.error(e);
    } finally {
        setLoading(false);
    }
  };

  return (
    <div className="h-full flex flex-col max-w-4xl mx-auto">
       <div className="flex-1 bg-slate-900/90 border border-slate-800 rounded-xl overflow-hidden flex flex-col shadow-2xl backdrop-blur-sm">
          
          {/* Header */}
          <div className="h-16 bg-slate-900 border-b border-wine-900/30 px-6 flex items-center justify-between">
             <div className="flex items-center space-x-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-wine-600 to-grape-600 flex items-center justify-center text-white shadow-lg shadow-wine-900/20">
                   <Bot size={24} />
                </div>
                <div>
                   <h3 className="text-white font-medium text-sm">Assistente de Operações</h3>
                   <p className="text-slate-400 text-xs flex items-center mt-0.5">
                      <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full mr-1.5"></span>
                      Online • Gemini 2.5 Flash
                   </p>
                </div>
             </div>
             <button 
                onClick={() => setMessages([messages[0]])}
                className="text-slate-500 hover:text-wine-400 transition-colors p-2 rounded-lg hover:bg-slate-800" 
                title="Limpar Chat"
             >
                <Trash2 size={18} />
             </button>
          </div>

          {/* Área de Mensagens */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
             {messages.map((msg) => (
               <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`flex max-w-[80%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                     
                     <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 shadow-lg ${
                        msg.role === 'user' ? 'bg-slate-700 ml-3' : 'bg-gradient-to-br from-wine-600 to-wine-800 mr-3'
                     }`}>
                        {msg.role === 'user' ? <User size={16} className="text-slate-300"/> : <Sparkles size={16} className="text-white"/>}
                     </div>

                     <div className={`p-4 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap shadow-sm ${
                        msg.role === 'user' 
                          ? 'bg-slate-700 text-white rounded-tr-sm' 
                          : 'bg-slate-800/80 text-slate-200 border border-slate-700 rounded-tl-sm'
                     }`}>
                        {msg.text}
                     </div>

                  </div>
               </div>
             ))}
             {loading && (
                 <div className="flex justify-start">
                     <div className="flex flex-row">
                        <div className="w-8 h-8 rounded-full bg-slate-800 mr-3 flex items-center justify-center">
                            <Bot size={16} className="text-wine-500" />
                        </div>
                        <div className="bg-slate-800/50 border border-slate-700 px-4 py-3 rounded-2xl rounded-tl-sm flex items-center space-x-2">
                            <span className="w-2 h-2 bg-wine-400 rounded-full animate-bounce"></span>
                            <span className="w-2 h-2 bg-wine-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></span>
                            <span className="w-2 h-2 bg-wine-400 rounded-full animate-bounce" style={{animationDelay: '0.4s'}}></span>
                        </div>
                     </div>
                 </div>
             )}
             <div ref={messagesEndRef} />
          </div>

          {/* Área de Input */}
          <div className="p-4 bg-slate-900 border-t border-slate-800">
             <div className="flex items-center space-x-4">
                <input
                   type="text"
                   value={input}
                   onChange={(e) => setInput(e.target.value)}
                   onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                   placeholder="Pergunte sobre eficiência, relatórios de turno ou erros..."
                   className="flex-1 bg-slate-950 text-white placeholder-slate-600 border border-slate-800 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-wine-600 focus:border-transparent transition-all"
                />
                <button 
                  onClick={handleSend}
                  disabled={loading || !input.trim()}
                  className="bg-wine-600 hover:bg-wine-500 disabled:opacity-50 disabled:cursor-not-allowed text-white p-3 rounded-xl transition-colors shadow-lg shadow-wine-900/30"
                >
                   <Send size={20} />
                </button>
             </div>
             <p className="text-center text-slate-600 text-[10px] mt-3">
                IA pode cometer erros. Verifique dados críticos de produção manualmente.
             </p>
          </div>

       </div>
    </div>
  );
};