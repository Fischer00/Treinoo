import React, { useState } from 'react';
import { MessageCircle, Send, Smartphone } from 'lucide-react';
import { whatsappService } from '../services/whatsappService';

interface WhatsAppSimulatorProps {
  onUpdate: (data: any) => void;
}

export const WhatsAppSimulator: React.FC<WhatsAppSimulatorProps> = ({ onUpdate }) => {
  const [message, setMessage] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [messageHistory, setMessageHistory] = useState<string[]>([]);

  const sendMessage = () => {
    if (!message.trim()) return;

    console.log('=== ENVIANDO MENSAGEM ===');
    console.log('Mensagem:', message);

    // Adiciona à história
    setMessageHistory(prev => [...prev, message]);
    
    // Processa a mensagem
    const parsedData = whatsappService.parseWhatsAppMessage(message);
    console.log('Dados parseados:', parsedData);
    
    if (parsedData) {
      onUpdate(parsedData);
      setMessageHistory(prev => [...prev, `✅ Dados atualizados!`]);
    } else {
      setMessageHistory(prev => [...prev, `❌ Formato não reconhecido`]);
    }

    setMessage('');
  };

  const quickMessages = [
    'peso 73.5',
    'extensora uni 97kg 8x3',
    'panturilha 142 10 3',
    'stiff 165kg 8x3',
    'calorias 2650'
  ];

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 left-6 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-2xl transition-all duration-300 z-50 flex items-center gap-2"
      >
        <MessageCircle className="w-6 h-6" />
        <span className="hidden sm:block font-bold">WhatsApp</span>
      </button>
    );
  }

  return (
    <div className="fixed bottom-6 left-6 w-80 bg-white rounded-2xl shadow-2xl border border-gray-200 z-50">
      {/* Header */}
      <div className="bg-green-500 text-white p-4 rounded-t-2xl flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Smartphone className="w-5 h-5" />
          <span className="font-bold">Workout Bot</span>
        </div>
        <button
          onClick={() => setIsOpen(false)}
          className="text-white hover:bg-green-600 p-1 rounded"
        >
          ✕
        </button>
      </div>

      {/* Messages */}
      <div className="h-64 overflow-y-auto p-4 space-y-2">
        <div className="text-sm text-gray-500 text-center mb-4">
          Envie suas atualizações de treino
        </div>
        
        {messageHistory.map((msg, index) => (
          <div
            key={index}
            className={`p-2 rounded-lg max-w-xs ${
              msg.startsWith('✅') || msg.startsWith('❌')
                ? 'bg-gray-100 text-gray-700 text-sm'
                : 'bg-green-500 text-white ml-auto'
            }`}
          >
            {msg}
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="p-3 border-t border-gray-100">
        <div className="text-xs text-gray-500 mb-2">Mensagens rápidas:</div>
        <div className="grid grid-cols-2 gap-1">
          {quickMessages.map((quickMsg, index) => (
            <button
              key={index}
              onClick={() => setMessage(quickMsg)}
              className="text-xs bg-gray-100 hover:bg-gray-200 p-2 rounded text-left transition-colors"
            >
              {quickMsg}
            </button>
          ))}
        </div>
      </div>

      {/* Input */}
      <div className="p-4 border-t border-gray-100">
        <div className="flex gap-2">
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
            placeholder="Ex: peso 74 ou supino 95kg 8x3"
            className="flex-1 p-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-green-500"
          />
          <button
            onClick={sendMessage}
            className="bg-green-500 hover:bg-green-600 text-white p-2 rounded-lg transition-colors"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
        
        <div className="text-xs text-gray-500 mt-2">
          Formatos: "peso 74", "supino 95kg 8x3", "calorias 2600"
        </div>
      </div>
    </div>
  );
};