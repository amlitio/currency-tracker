"use client";
import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

export default function Home() {
  const [cards, setCards] = useState<any[]>([]);

  useEffect(() => {
    async function fetchCards() {
      const { data } = await supabase.from('cards').select('*').order('card_number');
      setCards(data || []);
    }
    fetchCards();
  }, []);

  return (
    <main className="min-h-screen bg-slate-950 p-6 md:p-12">
      <header className="mb-10">
        <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-amber-600">
          Series 5 Tracker
        </h1>
        <p className="text-slate-400 mt-2">Manage your collection like a professional.</p>
      </header>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
        {cards.map((card) => (
          <div key={card.id} className="group relative bg-slate-900 border border-slate-800 p-5 rounded-2xl transition-all hover:scale-105 hover:border-yellow-500/50 hover:shadow-[0_0_20px_rgba(234,179,8,0.1)]">
            <span className="text-yellow-500/80 font-mono text-sm">#{card.card_number}</span>
            <h2 className="text-white font-bold text-lg mt-1 leading-tight">{card.title}</h2>
            <p className="text-slate-500 text-xs mt-2 uppercase tracking-widest">{card.artist}</p>
            
            <button className="mt-4 w-full py-2 bg-slate-800 hover:bg-yellow-600 text-white font-semibold rounded-lg text-sm transition">
              Add to Collection
            </button>
          </div>
        ))}
      </div>
    </main>
  );
}