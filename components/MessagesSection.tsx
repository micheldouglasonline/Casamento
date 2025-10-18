
import React, { useState } from 'react';
import { type Message } from '../types';
import { MessageIcon } from './icons/MessageIcon';

interface MessagesSectionProps {
  messages: Message[];
  addMessage: (name: string, text: string) => void;
}

const MessagesSection: React.FC<MessagesSectionProps> = ({ messages, addMessage }) => {
  const [name, setName] = useState('');
  const [text, setText] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !text.trim()) {
      setError('Por favor, preencha seu nome e a mensagem.');
      return;
    }
    addMessage(name, text);
    setName('');
    setText('');
    setError('');
  };

  return (
    <section id="mensagens" className="py-20 bg-champagne/50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="font-serif text-4xl md:text-5xl text-charcoal">Mural de Mensagens</h2>
          <p className="mt-4 text-lg text-charcoal/80 max-w-2xl mx-auto">
            Deixem uma mensagem de carinho para os noivos. Adoraremos ler cada uma delas!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Formulário de Mensagem */}
          <div className="bg-white p-8 rounded-lg shadow-lg">
            <h3 className="font-serif text-2xl text-gold mb-6">Deixe sua mensagem</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-charcoal/90">Seu nome</label>
                <input
                  type="text"
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1 block w-full px-3 py-2 bg-ivory border border-champagne rounded-md shadow-sm focus:outline-none focus:ring-gold focus:border-gold"
                  placeholder="Ex: João e Maria"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-charcoal/90">Sua mensagem</label>
                <textarea
                  id="message"
                  rows={4}
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  className="mt-1 block w-full px-3 py-2 bg-ivory border border-champagne rounded-md shadow-sm focus:outline-none focus:ring-gold focus:border-gold"
                  placeholder="Escreva algo especial..."
                ></textarea>
              </div>
              {error && <p className="text-red-500 text-sm">{error}</p>}
              <button
                type="submit"
                className="w-full bg-gold text-white px-6 py-3 rounded-full hover:bg-amber-800 transition-colors duration-300 shadow-md"
              >
                Enviar Mensagem
              </button>
            </form>
          </div>

          {/* Lista de Mensagens */}
          <div className="h-[500px] overflow-y-auto pr-4 space-y-6">
            {messages.map((msg) => (
              <div key={msg.id} className="bg-white p-6 rounded-lg shadow-md animate-fade-in">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <MessageIcon className="w-8 h-8 text-taupe"/>
                  </div>
                  <div>
                    <p className="text-charcoal/80 italic">"{msg.text}"</p>
                    <p className="text-right mt-3 font-semibold text-gold">- {msg.name}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default MessagesSection;
