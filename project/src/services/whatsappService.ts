export async function sendWhatsAppMessage(
  phone: string,
  message: string
) {
  try {
    console.log("Mensagem enviada para:", phone);
  } catch (error) {
    console.error("Erro ao enviar mensagem:", error);
  }
}

function parseWhatsAppMessage(message: string) {
  const text = message.toLowerCase().trim();
  console.log('=== PARSEANDO MENSAGEM ===');
  console.log('Texto original:', message);
  console.log('Texto processado:', text);
  
  // Parse weight messages
  const weightMatch = text.match(/peso\s+(\d+(?:\.\d+)?)/);
  if (weightMatch) {
    const result = { weight: parseFloat(weightMatch[1]) };
    console.log('Peso encontrado:', result);
    return result;
  }
  
  // Parse calories messages
  const caloriesMatch = text.match(/(?:calorias|kcal)\s+(\d+)/);
  if (caloriesMatch) {
    const result = { calories: parseInt(caloriesMatch[1]) };
    console.log('Calorias encontradas:', result);
    return result;
  }
  
  // Parse exercise messages - formato mais flexível
  const exercisePatterns = [
    // "supino 100kg 8x3" ou "supino 100 8x3"
    /^(\w+(?:\s+\w+)*)\s+(\d+)(?:kg)?\s+(\d+)x(\d+)$/,
    // "supino 100kg 8 3" ou "supino 100 8 3"
    /^(\w+(?:\s+\w+)*)\s+(\d+)(?:kg)?\s+(\d+)\s+(\d+)$/,
    // "supino 100" (assume 8x3 como padrão)
    /^(\w+(?:\s+\w+)*)\s+(\d+)(?:kg)?$/
  ];
  
  for (const pattern of exercisePatterns) {
    const match = text.match(pattern);
    if (match) {
      console.log('Match encontrado:', match);
      const name = match[1].trim();
      const weight = parseInt(match[2]);
      const reps = parseInt(match[3] || '8');
      const sets = parseInt(match[4] || '3');
      
      const result = {
        exercise: {
          name,
          weight,
          reps,
          sets
        }
      };
      
      console.log('Exercício parseado:', result);
      return result;
    }
  }
  
  console.log('❌ Nenhum padrão encontrado');
  return null;
}

export const whatsappService = {
  parseWhatsAppMessage
};