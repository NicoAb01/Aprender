
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Volume2, CheckCircle, RefreshCw } from 'lucide-react';
import { WordItem } from '../constants';

interface WordGameProps {
  wordItem: WordItem;
  onClose: () => void;
}

export default function WordGame({ wordItem, onClose }: WordGameProps) {
  const [currentLetters, setCurrentLetters] = useState<string[]>([]);
  const [scrambledLetters, setScrambledLetters] = useState<string[]>([]);
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    // Scaffold initial state
    const letters = wordItem.name.split('');
    const shuffled = [...letters].sort(() => Math.random() - 0.5);
    setScrambledLetters(shuffled);
    setCurrentLetters(new Array(letters.length).fill(''));
    setIsCompleted(false);
  }, [wordItem]);

  const speak = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      
      setTimeout(() => {
        // En español, las letras sueltas a veces suenan mejor en mayúsculas para que el motor las reconozca como el nombre de la letra
        const utterance = new SpeechSynthesisUtterance(text.length === 1 ? text.toUpperCase() : text.toLowerCase());
        utterance.lang = 'es-ES';
        utterance.rate = 0.8; 
        utterance.pitch = 1.1;
        window.speechSynthesis.speak(utterance);
      }, 50);
    }
  };

  const handleLetterClick = (letter: string, index: number) => {
    if (isCompleted) return;

    speak(letter);

    // Find first empty slot
    const nextSlot = currentLetters.indexOf('');
    if (nextSlot !== -1) {
      const newLetters = [...currentLetters];
      newLetters[nextSlot] = letter;
      setCurrentLetters(newLetters);

      // Remove from scrambled
      const newScrambled = [...scrambledLetters];
      newScrambled.splice(index, 1);
      setScrambledLetters(newScrambled);

      // Check if finished
      if (newLetters.join('') === wordItem.name) {
        setIsCompleted(true);
        setTimeout(() => {
          speak("¡Muy bien! " + wordItem.name);
        }, 500);
      } else if (newLetters.every(l => l !== '')) {
         // Filled but incorrect? 
         // Let's implement a simple "oops" or just let them reset
      }
    }
  };

  const resetGame = () => {
    const letters = wordItem.name.split('');
    const shuffled = [...letters].sort(() => Math.random() - 0.5);
    setScrambledLetters(shuffled);
    setCurrentLetters(new Array(letters.length).fill(''));
    setIsCompleted(false);
  };

  const removeLetter = (index: number) => {
    if (isCompleted) return;
    const letter = currentLetters[index];
    if (!letter) return;

    const newLetters = [...currentLetters];
    newLetters[index] = '';
    setCurrentLetters(newLetters);

    setScrambledLetters([...scrambledLetters, letter]);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm"
    >
      <motion.div
        initial={{ scale: 0.9, y: 40 }}
        animate={{ scale: 1, y: 0 }}
        className="bg-white rounded-[40px] border-b-[12px] border-slate-200 shadow-2xl w-full max-w-3xl p-6 sm:p-12 flex flex-col items-center relative overflow-hidden"
      >
        <button
          onClick={onClose}
          className="absolute top-6 right-8 text-4xl text-slate-300 hover:text-red-400 font-black transition-colors"
        >
          ✕
        </button>

        {/* Word Display Area */}
        <div className="mb-12 flex flex-col items-center w-full">
          <motion.div
            animate={isCompleted ? { scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] } : {}}
            transition={{ duration: 0.5, repeat: isCompleted ? Infinity : 0, repeatDelay: 1 }}
            className="w-40 h-40 sm:w-56 sm:h-56 bg-blue-50 rounded-full flex items-center justify-center mb-10 border-4 border-blue-100 shadow-inner relative"
          >
            <img
              src={wordItem.imageUrl}
              alt={wordItem.name}
              className="w-3/4 h-3/4 object-cover rounded-full"
              referrerPolicy="no-referrer"
            />
            {isCompleted && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-2 -right-2 bg-green-400 text-white p-2 rounded-full shadow-lg border-b-4 border-green-600"
              >
                <CheckCircle size={32} />
              </motion.div>
            )}
          </motion.div>

          <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
            {currentLetters.map((letter, idx) => (
              <motion.div
                key={idx}
                whileTap={{ scale: 0.95 }}
                onClick={() => removeLetter(idx)}
                className={`
                  w-14 h-18 sm:w-20 sm:h-24 
                  flex items-center justify-center 
                  text-3xl sm:text-5xl font-black transition-all cursor-pointer
                  border-b-8 ${letter ? 'border-orange-400 text-blue-600' : 'border-slate-200 text-slate-200'}
                `}
              >
                {letter || '_'}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Scrambled Letters Bank */}
        <div className="w-full flex flex-col items-center min-h-[120px]">
          <AnimatePresence mode="popLayout">
            {!isCompleted ? (
              <motion.div 
                key="game-playing"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-wrap justify-center gap-4 sm:gap-6"
              >
                {scrambledLetters.map((letter, idx) => {
                  const colors = [
                    'bg-orange-400 border-orange-600',
                    'bg-green-400 border-green-600',
                    'bg-red-400 border-red-600',
                    'bg-blue-400 border-blue-600',
                    'bg-purple-400 border-purple-600'
                  ];
                  const colorClass = colors[idx % colors.length];

                  return (
                    <motion.button
                      key={`${letter}-${idx}`}
                      layout
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      whileHover={{ y: -4 }}
                      whileTap={{ y: 4, borderBottomWidth: '0px' }}
                      onMouseEnter={() => speak(letter)}
                      onClick={() => handleLetterClick(letter, idx)}
                      className={`
                        w-16 h-20 sm:w-20 sm:h-24 
                        flex items-center justify-center 
                        text-3xl sm:text-5xl font-black text-white 
                        rounded-2xl border-b-8 transition-all relative
                        ${colorClass}
                      `}
                    >
                      {letter}
                      <span className="absolute bottom-2 right-2 text-[10px] opacity-40">🔊</span>
                    </motion.button>
                  );
                })}
              </motion.div>
            ) : (
              <motion.div
                key="game-completed"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex flex-col items-center gap-6"
              >
                <div className="flex gap-4">
                  <button
                    onClick={resetGame}
                    className="flex items-center gap-2 px-8 py-4 bg-yellow-400 border-b-8 border-yellow-600 text-gray-800 rounded-2xl font-black uppercase tracking-widest shadow-lg transition-all hover:-translate-y-1 active:translate-y-1 active:border-b-0"
                  >
                    <RefreshCw size={24} />
                    Repetir
                  </button>
                  <button
                    onClick={() => speak(wordItem.name)}
                    className="flex items-center gap-2 px-8 py-4 bg-blue-400 border-b-8 border-blue-600 text-white rounded-2xl font-black uppercase tracking-widest shadow-lg transition-all hover:-translate-y-1 active:translate-y-1 active:border-b-0"
                  >
                    <Volume2 size={24} />
                    Escuchar
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Instructions */}
        {!isCompleted && (
          <div className="mt-12 text-slate-400 font-bold uppercase tracking-widest flex items-center gap-2 text-xs sm:text-sm">
            <span>Busca las letras para formar la palabra</span>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
