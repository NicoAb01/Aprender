
import React from 'react';
import { motion } from 'motion/react';
import { WordItem } from '../constants';

interface WordCardProps {
  word: WordItem;
  onClick: () => void;
}

export default function WordCard({ word, onClick }: WordCardProps) {
  // Map levels or categories to theme-consistent colors
  const borderColor = 
    word.category === 'animal' 
      ? ['border-blue-200', 'border-green-200', 'border-red-200'][word.level - 1]
      : ['border-yellow-300', 'border-orange-200', 'border-sky-200'][word.level - 1];

  const shadowColor = 
    word.category === 'animal' ? 'shadow-blue-100' : 'shadow-orange-100';

  return (
    <motion.button
      whileHover={{ y: -8, scale: 1.02 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`
        group relative w-full bg-white rounded-3xl p-4 
        border-4 ${borderColor} ${shadowColor}
        shadow-[0_8px_0_rgba(0,0,0,0.05)] hover:shadow-[0_12px_20px_rgba(0,0,0,0.1)] 
        transition-all duration-300 flex flex-col items-center gap-3
      `}
    >
      <div className="relative w-full aspect-square overflow-hidden rounded-2xl bg-slate-50 border-2 border-slate-100 shadow-inner">
        <img
          src={word.imageUrl}
          alt={word.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>
      
      <div className="pt-2">
        <span className="text-lg font-black text-slate-700 uppercase tracking-widest leading-none">
          {word.name}
        </span>
      </div>
      
      {/* Difficulty indicators - Theme style */}
      <div className="absolute top-2 right-2 flex gap-0.5">
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className={`w-1.5 h-1.5 rounded-full ${i < word.level ? 'bg-orange-400' : 'bg-slate-200'}`}
          />
        ))}
      </div>
    </motion.button>
  );
}
