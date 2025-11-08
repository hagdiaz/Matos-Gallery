import { GoogleGenAI, Modality } from "@google/genai";

const API_KEY = process.env.API_KEY;
if (!API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

// FIX: Replace Node.js `Buffer` with a browser-compatible function for base64 encoding.
function arrayBufferToBase64(buffer: ArrayBuffer): string {
    let binary = '';
    const bytes = new Uint8Array(buffer);
    const len = bytes.byteLength;
    for (let i = 0; i < len; i++) {
        binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary);
}

async function urlToGenerativePart(url: string, mimeType: string) {
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(`Failed to fetch image from ${url}: ${response.statusText}`);
    }
    const buffer = await response.arrayBuffer();
    const data = arrayBufferToBase64(buffer);
    return {
        inlineData: {
            data,
            mimeType
        },
    };
}

export const generateArtPreview = async (
    roomImageBase64: string,
    artworkImageUrl: string
): Promise<string> => {
    try {
        const roomImageMimeType = roomImageBase64.substring(roomImageBase64.indexOf(":") + 1, roomImageBase64.indexOf(";"));
        const roomImageData = roomImageBase64.split(',')[1];
        
        const artworkImagePart = await urlToGenerativePart(artworkImageUrl, "image/jpeg");

        const prompt = `Edita la primera imagen (una habitación) para integrar realisticamente la segunda imagen (una obra de arte) en la pared principal o un espacio vacío visible. Ajusta la escala para que la obra de arte quepa naturalmente en la pared (un tamaño aproximado de 80x100cm en proporción a los muebles). Agrega sombras suaves y una iluminación natural que coincida con la habitación. Asegura que la perspectiva de la obra de arte sea correcta como si estuviera colgada en la pared. Mantén el estilo realista de la foto de la habitación, alta resolución, y consistencia de colores y texturas. No alteres ningún otro elemento de la habitación. El resultado final debe ser solo la imagen editada en formato JPEG.`;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image',
            contents: {
                parts: [
                    {
                        inlineData: {
                            mimeType: roomImageMimeType,
                            data: roomImageData,
                        },
                    },
                    artworkImagePart,
                    {
                        text: prompt
                    },
                ],
            },
            config: {
                responseModalities: [Modality.IMAGE],
            },
        });

        const imagePart = response.candidates?.[0]?.content?.parts?.find(part => part.inlineData);

        if (imagePart && imagePart.inlineData) {
            return `data:${imagePart.inlineData.mimeType};base64,${imagePart.inlineData.data}`;
        } else {
            throw new Error("No image was generated in the API response.");
        }

    } catch (error) {
        console.error("Error calling Gemini API:", error);
        throw new Error("Failed to generate art preview from Gemini API.");
    }
};