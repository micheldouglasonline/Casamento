
import React, { useState } from 'react';
import { type Message } from './types';
import Header from './components/Header';
import Hero from './components/Hero';
import OurStory from './components/OurStory';
import MessagesSection from './components/MessagesSection';
import EventDetails from './components/EventDetails';
import GiftRegistry from './components/GiftRegistry';
import Footer from './components/Footer';
import AudioPlayer from './components/AudioPlayer';

const initialMessages: Message[] = [
  { id: 1, name: 'Ana & João (Padrinhos)', text: 'Leila e Michel, que a jornada de vocês seja repleta de cumplicidade, amor e alegrias sem fim. Estamos honrados em testemunhar essa união. Felicidades!' },
  { id: 2, name: 'Família Silva', text: 'Que o amor de vocês floresça a cada dia. Desejamos uma vida inteira de felicidade, paz e harmonia. Parabéns ao casal!' },
  { id: 3, name: 'Mariana (Amiga)', text: 'Amiga, ver você encontrando a felicidade ao lado do Michel é um presente. Que vocês construam memórias incríveis juntos. Amo vocês!' },
];

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>(initialMessages);

  const addMessage = (name: string, text: string) => {
    const newMessage: Message = {
      id: messages.length + 1,
      name,
      text,
    };
    setMessages([newMessage, ...messages]);
  };

  return (
    <div className="bg-ivory text-charcoal font-sans antialiased">
      <Header />
      <main>
        <Hero />
        <OurStory />
        <EventDetails />
        <MessagesSection messages={messages} addMessage={addMessage} />
        <GiftRegistry />
      </main>
      <Footer />
      <AudioPlayer src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" />
    </div>
  );
};

export default App;
