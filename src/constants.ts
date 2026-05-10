
export type Category = 'animal' | 'cosa';
export type Level = 1 | 2 | 3;

export interface WordItem {
  id: string;
  name: string;
  category: Category;
  level: Level;
  imageUrl: string;
}

export const WORDS: WordItem[] = [
  // ANIMALES
  { id: '1', name: 'OSO', category: 'animal', level: 1, imageUrl: '/imagenes/oso.jpg' },
  { id: '2', name: 'PATO', category: 'animal', level: 1, imageUrl: '/imagenes/pato.jpg' },
  { id: '3', name: 'LEON', category: 'animal', level: 2, imageUrl: '/imagenes/leon.jpg' },
  { id: '4', name: 'PERRO', category: 'animal', level: 2, imageUrl: '/imagenes/perro.jpg' },
  { id: '5', name: 'GATO', category: 'animal', level: 2, imageUrl: '/imagenes/gato.png' },
  { id: '6', name: 'CERDO', category: 'animal', level: 2, imageUrl: '/imagenes/cerdo.png' },
  { id: '7', name: 'GALLO', category: 'animal', level: 2, imageUrl: '/imagenes/gallo.png' },
  { id: '8', name: 'COCODRILO', category: 'animal', level: 3, imageUrl: '/imagenes/cocodrilo.png' },
  { id: '9', name: 'HORMIGA', category: 'animal', level: 3, imageUrl: '/imagenes/hormiga.png' },
  { id: '10', name: 'LOMBRIZ', category: 'animal', level: 3, imageUrl: '/imagenes/lombriz.png' },
  { id: '11', name: 'PAJARO', category: 'animal', level: 3, imageUrl: '/imagenes/pajaro.png' },
  { id: '12', name: 'TIGRE', category: 'animal', level: 3, imageUrl: 'https://loremflickr.com/400/400/tiger,cartoon' },
  { id: '13', name: 'GALLINA', category: 'animal', level: 3, imageUrl: 'https://loremflickr.com/400/400/hen,drawing' },
  { id: '14', name: 'MARIPOSA', category: 'animal', level: 3, imageUrl: '/imagenes/mariposa.png' },

  // COSAS / PERSONAS
  { id: '15', name: 'SOL', category: 'cosa', level: 1, imageUrl: '/imagenes/sol.png' },
  { id: '16', name: 'LUNA', category: 'cosa', level: 1, imageUrl: '/imagenes/luna.png' },
  { id: '17', name: 'CASA', category: 'cosa', level: 1, imageUrl: '/imagenes/casa.png' },
  { id: '18', name: 'FLOR', category: 'cosa', level: 1, imageUrl: '/imagenes/flor.png' },
  { id: '19', name: 'PAPA', category: 'cosa', level: 1, imageUrl: 'https://loremflickr.com/400/400/man,cartoon,father' },
  { id: '20', name: 'MAMA', category: 'cosa', level: 1, imageUrl: 'https://loremflickr.com/400/400/woman,cartoon,mother' },
  { id: '21', name: 'CAMA', category: 'cosa', level: 1, imageUrl: '/imagenes/cama.png' },
  { id: '22', name: 'MESA', category: 'cosa', level: 1, imageUrl: '/imagenes/mesa.png' },
  { id: '23', name: 'AUTO', category: 'cosa', level: 2, imageUrl: '/imagenes/auto.png' },
  { id: '24', name: 'SILLA', category: 'cosa', level: 2, imageUrl: '/imagenes/silla.png' },
  { id: '25', name: 'BICI', category: 'cosa', level: 2, imageUrl: '/imagenes/bici.png' },
  { id: '26', name: 'NUBE', category: 'cosa', level: 2, imageUrl: '/imagenes/nube.png' },
  { id: '27', name: 'ARBOL', category: 'cosa', level: 2, imageUrl: '/imagenes/arbol.png' },
  { id: '30', name: 'ESTRELLA', category: 'cosa', level: 3, imageUrl: '/imagenes/estrella.png' },
  { id: '31', name: 'REMERA', category: 'cosa', level: 3, imageUrl: '/imagenes/remera.png' },
];
