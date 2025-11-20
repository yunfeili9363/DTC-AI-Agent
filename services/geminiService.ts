import { GoogleGenAI, Type } from "@google/genai";

// Helper to get AI instance
const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY });

export const searchMarketTrends = async (niche: string): Promise<{ analysis: string; sources: { title: string; uri: string }[] }> => {
  const ai = getAI();
  
  // Using Google Search Grounding for real-time market data
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: `Analyze the current market trends for the '${niche}' e-commerce niche in 2024-2025. 
    Identify 3-5 winning product sub-categories, current consumer pain points, and rising trends.
    Format the output as a concise strategic report in Chinese.`,
    config: {
      tools: [{ googleSearch: {} }],
    },
  });

  const text = response.text || "No analysis generated.";
  
  // Extract grounding chunks (sources)
  const sources: { title: string; uri: string }[] = [];
  const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
  
  if (chunks) {
    chunks.forEach((chunk: any) => {
      if (chunk.web) {
        sources.push({ title: chunk.web.title, uri: chunk.web.uri });
      }
    });
  }

  return { analysis: text, sources };
};

export const generateProductCopy = async (productName: string, features: string): Promise<any> => {
  const ai = getAI();
  
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: `Generate marketing copy for a product named '${productName}'. Features: ${features}. 
    Return a JSON object with title, seoDescription, 5 bullet points (features), and 3 short ad hooks for TikTok/Instagram.
    Language: Chinese.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          seoDescription: { type: Type.STRING },
          features: { type: Type.ARRAY, items: { type: Type.STRING } },
          adHooks: { type: Type.ARRAY, items: { type: Type.STRING } },
        }
      }
    },
  });

  try {
    return JSON.parse(response.text || "{}");
  } catch (e) {
    console.error("Failed to parse JSON", e);
    return null;
  }
};

export const generateProductImage = async (prompt: string): Promise<string | null> => {
  const ai = getAI();
  
  try {
    // Using Imagen 4 for high quality
    const response = await ai.models.generateImages({
      model: 'imagen-4.0-generate-001',
      prompt: `${prompt}, professional product photography, studio lighting, 8k resolution, high detail, commercial aesthetic`,
      config: {
        numberOfImages: 1,
        aspectRatio: '1:1',
        outputMimeType: 'image/jpeg'
      },
    });

    if (response.generatedImages?.[0]?.image?.imageBytes) {
      return `data:image/jpeg;base64,${response.generatedImages[0].image.imageBytes}`;
    }
    return null;
  } catch (error) {
    console.error("Image generation error:", error);
    throw error;
  }
};

// Helper for VEO API Key check
export const checkVeoKey = async (): Promise<boolean> => {
  const win = window as any;
  if (win.aistudio && win.aistudio.hasSelectedApiKey) {
    return await win.aistudio.hasSelectedApiKey();
  }
  return false;
};

export const openVeoKeySelector = async () => {
  const win = window as any;
  if (win.aistudio && win.aistudio.openSelectKey) {
    await win.aistudio.openSelectKey();
  }
};

export const generateProductVideo = async (prompt: string): Promise<string | null> => {
  // Re-instantiate with potentially new key from selection
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    let operation = await ai.models.generateVideos({
      model: 'veo-3.1-fast-generate-preview',
      prompt: `Cinematic product video of ${prompt}. 4k resolution, slow motion, highly detailed, commercial lighting.`,
      config: {
        numberOfVideos: 1,
        resolution: '1080p',
        aspectRatio: '9:16' // Vertical for TikTok/Reels
      }
    });

    // Polling mechanism
    while (!operation.done) {
      await new Promise(resolve => setTimeout(resolve, 5000)); // Check every 5 seconds
      operation = await ai.operations.getVideosOperation({ operation: operation });
    }

    const videoUri = operation.response?.generatedVideos?.[0]?.video?.uri;
    if (videoUri) {
      // Need to append key for download
      return `${videoUri}&key=${process.env.API_KEY}`;
    }
    return null;
  } catch (error) {
    console.error("Video generation error:", error);
    throw error;
  }
};