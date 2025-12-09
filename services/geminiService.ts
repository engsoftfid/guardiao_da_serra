import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

// Função auxiliar para obter a API Key de diferentes ambientes (Vite ou Node)
const getApiKey = () => {
  // @ts-ignore - Ignora erro de tipo se import.meta não estiver definido no ambiente de teste
  if (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_API_KEY) {
    // @ts-ignore
    return import.meta.env.VITE_API_KEY;
  }
  return process.env.API_KEY || '';
};

const apiKey = getApiKey();
const ai = new GoogleGenAI({ apiKey: apiKey });

const MODEL_TEXT = 'gemini-2.5-flash';
const MODEL_VISION = 'gemini-2.5-flash'; 

/**
 * Envia uma mensagem de texto para o Gemini (Chat).
 */
export const sendChatMessage = async (
  message: string, 
  history: { role: 'user' | 'model', text: string }[]
): Promise<string> => {
  try {
    if (!apiKey) {
        return "Erro de Configuração: Chave de API (VITE_API_KEY) não encontrada. Configure as variáveis de ambiente na Vercel.";
    }

    const contextPrompt = history.map(h => `${h.role === 'user' ? 'Operador' : 'IA'}: ${h.text}`).join('\n');
    const fullPrompt = `
      Você é o "Guardião da Serra", um assistente de IA especializado para gerentes de metalúrgicas na região de Caxias do Sul (Serra Gaúcha).
      Seu objetivo é ajudar a analisar erros de produção, eficiência e segurança industrial.
      Seja conciso, profissional, use termos técnicos da indústria metalúrgica e responda sempre em Português do Brasil.
      
      Histórico da Conversa:
      ${contextPrompt}
      
      Operador: ${message}
      IA:
    `;

    const response = await ai.models.generateContent({
      model: MODEL_TEXT,
      contents: fullPrompt,
    });

    return response.text || "Processei a solicitação, mas não recebi texto de saída.";
  } catch (error) {
    console.error("Erro no Chat Gemini:", error);
    return "Encontrei um erro ao me comunicar com o serviço de IA. Verifique sua chave de API.";
  }
};

/**
 * Analisa uma imagem (base64) para defeitos metalúrgicos.
 */
export const analyzeFrame = async (base64Image: string, prompt: string): Promise<string> => {
  try {
    if (!apiKey) {
        throw new Error("Chave de API ausente");
    }

    const cleanBase64 = base64Image.replace(/^data:image\/(png|jpeg|jpg|webp);base64,/, '');

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: MODEL_VISION,
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: 'image/jpeg',
              data: cleanBase64
            }
          },
          {
            text: `Papel: Especialista em Controle de Qualidade Metalúrgica. 
            Tarefa: ${prompt}
            Foco em: Trincas superficiais, irregularidades térmicas, deformidades estruturais ou riscos de segurança. Responda em Português do Brasil.`
          }
        ]
      }
    });

    return response.text || "Análise completa, mas nenhuma descrição foi fornecida.";
  } catch (error) {
    console.error("Erro na Visão Gemini:", error);
    return "Falha ao analisar o quadro da imagem. Verifique os logs do sistema.";
  }
};