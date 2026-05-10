import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { X, Save, Image as ImageIcon, Type, BarChart, Trash2 } from 'lucide-react';
import { WordItem, Category, Level } from '../constants';

interface EditWordModalProps {
  word?: WordItem | null;
  onClose: () => void;
  onSave: (word: WordItem) => void;
  onDelete?: (id: string) => void;
}

export default function EditWordModal({ word, onClose, onSave, onDelete }: EditWordModalProps) {
  const [name, setName] = useState(word?.name || '');
  const [imageUrl, setImageUrl] = useState(word?.imageUrl || '');
  const [category, setCategory] = useState<Category>(word?.category || 'animal');
  const [level, setLevel] = useState<Level>(word?.level || 1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !imageUrl) return;

    onSave({
      id: word?.id || Math.random().toString(36).substr(2, 9),
      name: name.toUpperCase().trim(),
      imageUrl: imageUrl.trim(),
      category,
      level,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md"
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        className="bg-white rounded-[32px] shadow-2xl w-full max-w-md overflow-hidden"
      >
        <div className="bg-orange-500 p-6 flex justify-between items-center text-white">
          <h2 className="text-xl font-black uppercase tracking-widest">
            {word ? 'Editar Carta' : 'Nueva Carta'}
          </h2>
          <button onClick={onClose} className="hover:rotate-90 transition-transform">
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-8 flex flex-col gap-6">
          {/* Preview Image */}
          <div className="flex justify-center">
            <div className="w-32 h-32 rounded-2xl bg-slate-100 border-2 border-dashed border-slate-300 flex items-center justify-center overflow-hidden">
              {imageUrl ? (
                <img src={imageUrl} alt="Preview" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              ) : (
                <ImageIcon size={40} className="text-slate-300" />
              )}
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1 block flex items-center gap-2">
                <Type size={14} /> Nombre de la Palabra
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="EJ: LUNA"
                className="w-full p-4 rounded-xl bg-slate-50 border-2 border-slate-200 focus:border-orange-500 outline-none font-bold uppercase transition-colors"
                required
              />
            </div>

            <div>
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1 block flex items-center gap-2">
                <ImageIcon size={14} /> URL de Imagen
              </label>
              <input
                type="text"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="https://... o palabras clave"
                className="w-full p-4 rounded-xl bg-slate-50 border-2 border-slate-200 focus:border-orange-500 outline-none font-medium transition-colors"
                required
              />
              <p className="text-[10px] text-slate-400 mt-1 italic">
                Tip: Puedes usar palabras clave (ej: "sunny cat") y se buscará una imagen por ti.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1 block">Categoría</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as Category)}
                  className="w-full p-4 rounded-xl bg-slate-50 border-2 border-slate-200 font-bold outline-none"
                >
                  <option value="animal">Animal</option>
                  <option value="cosa">Cosa</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1 block flex items-center gap-2">
                  <BarChart size={14} /> Dificultad
                </label>
                <select
                  value={level}
                  onChange={(e) => setLevel(Number(e.target.value) as Level)}
                  className="w-full p-4 rounded-xl bg-slate-50 border-2 border-slate-200 font-bold outline-none"
                >
                  <option value={1}>Nv. 1 (Fácil)</option>
                  <option value={2}>Nv. 2 (Medio)</option>
                  <option value={3}>Nv. 3 (Difícil)</option>
                </select>
              </div>
            </div>
          </div>

          <div className="flex gap-4">
            {word && onDelete && (
              <button
                type="button"
                onClick={() => {
                  if (confirm('¿Estás seguro de que quieres eliminar esta carta?')) {
                    onDelete(word.id);
                  }
                }}
                className="flex-1 py-4 bg-red-50 border-2 border-red-200 text-red-500 font-bold uppercase rounded-2xl hover:bg-red-100 transition-colors flex items-center justify-center gap-2"
              >
                <Trash2 size={20} />
                Borrar
              </button>
            )}
            <button
              type="submit"
              className={`
                flex-[2] py-4 bg-green-500 border-b-6 border-green-700 text-white font-black uppercase tracking-widest rounded-2xl shadow-lg hover:-translate-y-1 active:translate-y-1 active:border-b-0 transition-all flex items-center justify-center gap-2
              `}
            >
              <Save size={20} />
              {word ? 'Guardar' : 'Crear'}
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
}
