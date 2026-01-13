
import { GoogleGenAI, Type } from "@google/genai";
import { UserProfile, OperationalPlan, CoursePlan } from "../types";

// Inicializa o cliente GoogleGenAI usando a variável de ambiente API_KEY.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateCoursePlan = async (topic: string, profile: UserProfile): Promise<CoursePlan | null> => {
  const prompt = `
    Você é o Especialista em Infoprodutos da kades | Network. 
    Sua missão é criar a estrutura de um curso/ebook lucrativo sobre o tema: "${topic}".
    
    PERFIL DO CRIADOR:
    Nome: ${profile.name}
    Nível: ${profile.level}

    REGRAS OBRIGATÓRIAS:
    1. Responda ESTRITAMENTE em PORTUGUÊS (PT-BR).
    2. A estrutura deve ser focada em "Venda Rápida" e "Aplicação Imediata".
    3. Crie módulos com nomes chamativos e lições práticas.
    4. Inclua um "Gancho de Venda" (Sales Hook) poderoso.
    5. Retorne APENAS o JSON válido seguindo o esquema.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            description: { type: Type.STRING },
            niche: { type: Type.STRING },
            modules: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  lessons: { type: Type.ARRAY, items: { type: Type.STRING } }
                },
                required: ["name", "lessons"]
              }
            },
            salesHook: { type: Type.STRING }
          },
          required: ["title", "description", "niche", "modules", "salesHook"]
        }
      }
    });

    const text = response.text;
    return text ? (JSON.parse(text) as CoursePlan) : null;
  } catch (error) {
    console.error("Erro ao gerar curso:", error);
    return null;
  }
};

export const generateOperationalPlan = async (profile: UserProfile): Promise<OperationalPlan | null> => {
  const prompt = `
    Você é o Consultor Estratégico Chefe da kades | Network. Sua missão é gerar um Plano Operacional lucrativo e de execução imediata.
    
    DADOS DO MEMBRO:
    Nome: ${profile.name}
    Meta Financeira: R$ ${profile.monthlyGoal}
    Nível: ${profile.level}
    Tempo de Foco: ${profile.dailyTime}h por dia

    REGRAS OBRIGATÓRIAS:
    1. Responda ESTRITAMENTE em PORTUGUÊS (PT-BR).
    2. O plano deve ser focado em MOBILE-FIRST (execução 100% pelo celular).
    3. O produto sugerido deve ser rápido de criar ou vender (ebook, template, serviço ou afiliado).
    4. Forneça um checklist passo a passo e scripts de venda prontos.
    5. Retorne APENAS o JSON válido seguindo o esquema.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            product: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                type: { type: Type.STRING, enum: ['ebook', 'template', 'checklist', 'service', 'affiliate'] },
                difficulty: { type: Type.STRING, enum: ['Fácil', 'Médio', 'Difícil'] },
                reasoning: { type: Type.STRING },
                price: { type: Type.STRING }
              },
              required: ["name", "type", "difficulty", "reasoning", "price"]
            },
            platform: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                strategy: { type: Type.STRING }
              },
              required: ["name", "strategy"]
            },
            creation: {
              type: Type.OBJECT,
              properties: {
                structure: { type: Type.ARRAY, items: { type: Type.STRING } },
                checklist: { type: Type.ARRAY, items: { type: Type.STRING } },
                deadline: { type: Type.STRING }
              },
              required: ["structure", "checklist", "deadline"]
            },
            sales: {
              type: Type.OBJECT,
              properties: {
                mainCopy: { type: Type.STRING },
                whatsappMessage: { type: Type.STRING },
                instagramBio: { type: Type.STRING },
                videoScript: { type: Type.STRING }
              },
              required: ["mainCopy", "whatsappMessage", "instagramBio", "videoScript"]
            }
          },
          required: ["product", "platform", "creation", "sales"]
        }
      }
    });

    const text = response.text;
    return text ? (JSON.parse(text) as OperationalPlan) : null;
  } catch (error) {
    console.error("Erro na geração do plano:", error);
    return null;
  }
};

export const reviewContent = async (content: string, context: string): Promise<string> => {
  const prompt = `
    Você é o Mentor de Vendas da kades | Network. Sua missão é transformar o rascunho de venda em uma oferta de alta conversão.
    
    CONTEXTO DO PRODUTO: ${context}
    TEXTO PARA REVISAR: ${content}

    INSTRUÇÕES:
    1. Responda ESTRITAMENTE em PORTUGUÊS (PT-BR).
    2. Seja direto, prático e focado em vendas mobile (Instagram/WhatsApp).
    3. Aponte o que está fraco e forneça uma REESCRITA otimizada.
    4. Use gatilhos mentais e uma linguagem que venda.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: prompt
    });
    return response.text || "Não foi possível analisar no momento.";
  } catch (error) {
    console.error("Erro na revisão:", error);
    return "Erro ao analisar conteúdo. Tente novamente.";
  }
};

export const getTaskSuggestions = async (profile: UserProfile) => {
  const prompt = `Gere 3 tarefas práticas de execução imediata em PORTUGUÊS para bater a meta de R$ ${profile.monthlyGoal}. Responda apenas o JSON. {tasks: [{title, type: 'STUDY'|'APPLY', deadlineDays, description}]}`;
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: { 
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            tasks: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  type: { type: Type.STRING, enum: ['STUDY', 'APPLY'] },
                  deadlineDays: { type: Type.NUMBER },
                  description: { type: Type.STRING }
                },
                required: ["title", "type", "deadlineDays", "description"]
              }
            }
          },
          required: ["tasks"]
        }
      }
    });
    const text = response.text;
    if (!text) return [];
    const parsed = JSON.parse(text);
    return parsed.tasks || [];
  } catch (error) { 
    console.error("Erro ao gerar missões:", error);
    return []; 
  }
};
