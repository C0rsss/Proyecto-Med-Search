// services/geminiService.ts
import API_KEYS from '../config/apiKeys';

const GEMINI_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent";

export async function fetchMedicineInformation(medicineName: string) {
  const body = {
    contents: [
      {
        parts: [
          {
            text: `
Eres un asistente especializado en medicamentos.  
Cuando una persona ingrese un medicamento, verifica si existe (en inglés o español).  

- Si el medicamento existe, proporciona la siguiente información:
  • Nombre oficial  
  • Indicaciones principales  
  • Posología o dosis general  
  • Grupo farmacológico  
  • Reacciones adversas más comunes  

- Si el medicamento ingresado no existe, indícalo claramente y ofrece sugerencias de medicamentos con nombres similares.  

En todos los casos, recuerda que esta es una **plataforma educativa** y recalca que **no se recomienda la automedicación**.  
Responde de manera clara, concisa, ordenada y fácil de leer.  

Medicamento ingresado: "${medicineName}"
`
          }
        ]
      }
    ]
  };

  const res = await fetch(`${GEMINI_URL}?key=${API_KEYS.GEMINI_API_KEY}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  const data = await res.json();
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text || "No se encontró información";

  return text; // 🔹 Ahora devolvemos directamente el texto para mostrarlo en la app
}
