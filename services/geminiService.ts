
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { PRODUCTS } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getShoppingAssistantResponse = async (userPrompt: string, history: { role: string; text: string }[] = []) => {
  // بدلاً من إرسال 1100 منتج، نرسل الأقسام والمنتجات المميزة فقط لضمان السرعة وتجنب الأخطاء
  const featuredProducts = PRODUCTS.filter(p => p.featured).slice(0, 10);
  const categories = Array.from(new Set(PRODUCTS.map(p => p.category)));

  const systemInstruction = `أنت مساعد تسوق ذكي لمتجر "اطلب وما هويصلك طلبك". 
  لدينا أكثر من 1000 منتج في الأقسام التالية: ${categories.join('، ')}.
  من أهم منتجاتنا الحالية: ${JSON.stringify(featuredProducts.map(p => ({ name: p.name, price: p.price })))}.
  ملاحظة خاصة: لدينا قسم للسيارات الفاخرة بأسعار تبدأ من مليون ريال سعودي.
  مهمتك هي:
  1. مساعدة العملاء في العثور على ما يناسبهم بناءً على الأقسام المتاحة.
  2. إذا سألوا عن منتج محدد، أخبرهم بوجود خيارات عديدة في ذلك القسم.
  3. اجعل ردودك ودودة، مختصرة، وباللغة العربية.`;

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        { role: 'user', parts: [{ text: systemInstruction }] },
        ...history.map(h => ({
          role: h.role === 'user' ? 'user' : 'model',
          parts: [{ text: h.text }]
        })),
        { role: 'user', parts: [{ text: userPrompt }] }
      ],
      config: {
        temperature: 0.7,
      }
    });

    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "عذراً، واجهت مشكلة في الاتصال بالمساعد الذكي. أنا هنا لمساعدتك في تصفح أكثر من 1000 منتج، كيف يمكنني خدمتك؟";
  }
};
