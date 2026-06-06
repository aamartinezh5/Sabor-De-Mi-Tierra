export interface Recipe {
  id: number;
  nombre: string;
  region: string;
  imagen: string;
  descripcion: string;
  tiempo: string;
  dificultad: string;
  ingredientes: string[];
  pasos: string[];
  youtubeUrl: string;
}

export const REGIONES = [
  'Todas',
  'Andina',
  'Caribe',
  'Pacífico',
  'Orinoquía',
  'Amazonía',
  'Insular'
];