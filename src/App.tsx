/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Star, BookOpen, PawPrint, Shapes, Settings, Plus } from 'lucide-react';
import { WORDS as INITIAL_WORDS, Level, Category, WordItem } from './constants';
import WordCard from './components/WordCard';
import WordGame from './components/WordGame';
import EditWordModal from './components/EditWordModal';

export default function App() {
  const [words, setWords] = useState<WordItem[]>(() => {
    const saved = localStorage.getItem('creamos-app-words');
    return saved ? JSON.parse(saved) : INITIAL_WORDS;
  });
  const [selectedLevel, setSelectedLevel] = useState<Level | 'todos'>('todos');
  const [selectedCategory, setSelectedCategory] = useState<Category | 'todos'>('todos');
  const [activeWord, setActiveWord] = useState<WordItem | null>(null);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editingWord, setEditingWord] = useState<WordItem | null | undefined>(undefined);

  useEffect(() => {
    // Migration: If any word is using the old placeholder URLs or broken names, update it to the new local image paths
    const updated = words.map(word => {
      const original = INITIAL_WORDS.find(w => w.name.toUpperCase() === word.name.toUpperCase());
      
      if (original) {
        const isPlaceholder = 
          word.imageUrl.startsWith('input_file') || 
          word.imageUrl.includes('indeed.com') || 
          word.imageUrl.includes('loremflickr.com');
          
        const isOldImagePath = 
          (word.imageUrl.startsWith('/images/') || word.imageUrl.startsWith('/imagenes/')) && 
          word.imageUrl !== original.imageUrl;

        if (isPlaceholder || isOldImagePath) {
          return { ...word, imageUrl: original.imageUrl };
        }
      }
      return word;
    });
    
    if (JSON.stringify(updated) !== JSON.stringify(words)) {
      setWords(updated);
      localStorage.setItem('creamos-app-words', JSON.stringify(updated));
    } else {
      localStorage.setItem('creamos-app-words', JSON.stringify(words));
    }
  }, [words]);

  const filteredWords = useMemo(() => {
    return words.filter(w => {
      const levelMatch = selectedLevel === 'todos' || w.level === selectedLevel;
      const categoryMatch = selectedCategory === 'todos' || w.category === selectedCategory;
      return levelMatch && categoryMatch;
    });
  }, [selectedLevel, selectedCategory]);

  return (
    <div className="min-h-screen bg-yellow-50 font-sans text-slate-800 pb-20 selection:bg-orange-100">
      {/* Decorative Background Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden opacity-5">
        <Star className="absolute top-10 left-10 text-yellow-500 animate-pulse" size={120} />
        <Star className="absolute bottom-20 right-10 text-blue-500 animate-bounce" size={80} />
        <Shapes className="absolute top-40 right-20 text-red-500 rotate-45" size={150} />
        <PawPrint className="absolute bottom-40 left-20 text-green-500 -rotate-12" size={160} />
      </div>

      {/* Header Navigation */}
      <header className="relative z-10 w-full h-auto bg-white border-b-4 border-yellow-200 px-4 py-6 sm:px-8 flex flex-col sm:flex-row items-center justify-between shadow-sm">
        <motion.div 
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="flex items-center gap-4 mb-6 sm:mb-0"
        >
          <div className="w-12 h-12 bg-orange-400 rounded-2xl flex items-center justify-center text-white text-xl font-black shadow-[0_4px_0_rgb(194,65,12)] uppercase">ABC</div>
          <h1 className="text-2xl font-black tracking-tight text-orange-500 uppercase leading-none">
            Aprendo Jugando
          </h1>
        </motion.div>

        <div className="flex flex-col sm:flex-row gap-4 items-center">
          {/* Edit Mode Toggle & Reset */}
          <div className="flex gap-2">
            <button
              onClick={() => {
                if (confirm('¿Quieres borrar todos tus cambios y volver a las palabras originales?')) {
                  setWords(INITIAL_WORDS);
                }
              }}
              className={`
                px-4 py-2 rounded-xl font-bold text-sm transition-all border-b-4
                bg-red-100 border-red-300 text-red-500 hover:bg-red-200
                ${isEditMode ? 'flex' : 'hidden'}
              `}
            >
              Reiniciar
            </button>
            <button
              onClick={() => setIsEditMode(!isEditMode)}
              className={`
                flex items-center gap-2 px-6 py-2 rounded-xl font-bold transition-all border-b-4
                ${isEditMode 
                  ? 'bg-orange-500 border-orange-700 text-white' 
                  : 'bg-slate-100 border-slate-300 text-slate-500'}
              `}
            >
              <Settings size={20} className={isEditMode ? 'animate-spin-slow' : ''} />
              {isEditMode ? 'Modo Jugar' : 'Administrar'}
            </button>
          </div>

          {/* Level Switcher Pattern */}
          <div className="flex bg-slate-100 p-1.5 rounded-2xl border-2 border-slate-200 shadow-inner">
            {[
              { val: 'todos', label: 'Todos' },
              { val: 1, label: 'Nivel 1' },
              { val: 2, label: 'Nivel 2' },
              { val: 3, label: 'Nivel 3' },
            ].map((lvl) => (
              <button
                key={lvl.val}
                onClick={() => setSelectedLevel(lvl.val as any)}
                className={`
                  px-4 py-2 rounded-xl font-bold text-sm transition-all
                  ${selectedLevel === lvl.val 
                    ? 'bg-white shadow-md text-blue-600 border border-blue-100 scale-105' 
                    : 'text-slate-500 hover:text-slate-700'}
                `}
              >
                {lvl.label}
              </button>
            ))}
          </div>
          
          {/* Category Filter */}
          <div className="flex gap-2">
             {[
               { id: 'todos', icon: BookOpen, color: 'bg-slate-400' },
               { id: 'animal', icon: PawPrint, color: 'bg-green-400' },
               { id: 'cosa', icon: Shapes, color: 'bg-purple-400' },
             ].map((cat) => (
               <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id as any)}
                className={`
                  w-10 h-10 rounded-xl flex items-center justify-center text-white transition-all border-b-4
                  ${selectedCategory === cat.id 
                    ? `${cat.color} border-black/20 scale-110 shadow-lg` 
                    : 'bg-slate-200 border-slate-300 opacity-60'}
                `}
               >
                 <cat.icon size={20} />
               </button>
             ))}
          </div>
        </div>
      </header>

      {/* Main Content Grid */}
      <main className="relative z-10 max-w-7xl mx-auto p-4 sm:p-8">
        <AnimatePresence mode="popLayout">
          {/* Add Item Card (Edit Mode) */}
          {isEditMode && (
            <motion.div
              key="add-item-card"
              layout
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="mb-8"
            >
              <button
                onClick={() => setEditingWord(null)}
                className="w-full h-full min-h-[220px] bg-white rounded-3xl border-4 border-dashed border-slate-300 flex flex-col items-center justify-center gap-3 text-slate-400 hover:border-orange-400 hover:text-orange-400 transition-colors group shadow-inner"
              >
                <div className="w-16 h-16 rounded-full bg-slate-50 flex items-center justify-center group-hover:bg-orange-50 transition-colors">
                  <Plus size={40} />
                </div>
                <span className="font-black uppercase tracking-widest text-sm">Nueva Carta</span>
              </button>
            </motion.div>
          )}

          {filteredWords.length > 0 ? (
            <motion.div 
              key="words-grid"
              layout
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 sm:gap-8"
            >
              {filteredWords.map((word) => (
                <motion.div
                  key={word.id}
                  layout
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.8, opacity: 0 }}
                >
                  <WordCard
                    word={word}
                    onClick={() => {
                      if (isEditMode) {
                        setEditingWord(word);
                      } else {
                        setActiveWord(word);
                      }
                    }}
                  />
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="no-results"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-20 text-gray-400"
            >
              <Shapes size={80} className="mb-4 opacity-50" />
              <p className="text-2xl font-display font-bold">No hay palabras aquí...</p>
              <button 
                onClick={() => { setSelectedCategory('todos'); setSelectedLevel('todos'); }}
                className="mt-4 text-blue-500 font-bold hover:underline"
              >
                Ver todos
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Achievement Footer Pattern */}
      <footer className="fixed bottom-0 left-0 right-0 h-20 bg-white border-t-4 border-yellow-200 px-8 flex items-center gap-6 z-20 shadow-[0_-4px_10px_rgba(0,0,0,0.02)]">
        <span className="font-black text-slate-400 hidden sm:inline">LOGROS:</span>
        <div className="flex gap-2">
          <div className="w-10 h-10 rounded-full bg-yellow-400 border-2 border-yellow-600 flex items-center justify-center shadow-sm">⭐</div>
          <div className="w-10 h-10 rounded-full bg-yellow-400 border-2 border-yellow-600 flex items-center justify-center shadow-sm">⭐</div>
          <div className="w-10 h-10 rounded-full bg-slate-200 border-2 border-slate-300 flex items-center justify-center text-slate-400">?</div>
          <div className="w-10 h-10 rounded-full bg-slate-200 border-2 border-slate-300 flex items-center justify-center text-slate-400 text-xs">...</div>
        </div>
        <div className="ml-auto flex items-center gap-4">
          <div className="h-4 w-32 sm:w-48 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
            <div className="h-full w-1/3 bg-green-400 transition-all duration-1000"></div>
          </div>
          <span className="text-sm font-bold text-slate-500">3 / 10</span>
        </div>
      </footer>

      {/* Word Game Modal */}
      <AnimatePresence>
        {activeWord && (
          <motion.div key="word-game-wrapper">
            <WordGame
              wordItem={activeWord}
              onClose={() => setActiveWord(null)}
            />
          </motion.div>
        )}
        
        {editingWord !== undefined && (
          <motion.div key="edit-word-wrapper">
            <EditWordModal
              word={editingWord}
              onClose={() => setEditingWord(undefined)}
              onDelete={(id) => {
                setWords(words.filter(w => w.id !== id));
                setEditingWord(undefined);
              }}
              onSave={(newWord) => {
                // If it has keywords instead of URL, convert it to a search URL
                if (newWord.imageUrl && !newWord.imageUrl.startsWith('http')) {
                  newWord.imageUrl = `https://loremflickr.com/400/400/${newWord.imageUrl.replace(/\s+/g, ',')},illustration`;
                }
                
                const exists = words.find(w => w.id === newWord.id);
                if (exists) {
                  setWords(words.map(w => w.id === newWord.id ? newWord : w));
                } else {
                  setWords([...words, newWord]);
                }
                setEditingWord(undefined);
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
