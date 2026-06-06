import { Injectable } from '@angular/core';
import { Recipe } from '../models/recipe.model';

@Injectable({ providedIn: 'root' })
export class RecipesService {

  private recetas: Recipe[] = [
    // ── ANDINA ──────────────────────────────────────────────────
    {
      id: 1,
      nombre: 'Ajiaco Bogotano',
      region: 'Andina',
      imagen: 'assets/images/ajiaco.jpg',
      descripcion: 'Sopa tradicional de Bogotá con tres tipos de papa, pollo y guascas.',
      tiempo: '90 min', dificultad: 'Media',
      ingredientes: [
        '500g de papa criolla', '500g de papa pastusa', '500g de papa sabanera',
        '1 pechuga de pollo', 'Guascas al gusto', 'Mazorcas partidas',
        'Crema de leche', 'Alcaparras', 'Sal y pimienta'
      ],
      pasos: [
        'Hervir 2 litros de agua con el pollo, mazorcas y sal durante 30 minutos.',
        'Agregar las tres variedades de papa peladas y cortadas.',
        'Añadir las guascas y cocinar a fuego medio 45 minutos.',
        'Retirar el pollo, desmenuzarlo y reservar.',
        'Dejar que la papa criolla se deshaga para espesar el caldo.',
        'Servir con pollo desmenuzado, crema de leche y alcaparras.'
      ],
      youtubeUrl: 'https://www.youtube.com/watch?v=6liEBjVHBtE'
    },
    {
      id: 2,
      nombre: 'Bandeja Paisa',
      region: 'Andina',
      imagen: 'assets/images/bandeja_paisa.jpg',
      descripcion: 'Plato típico antioqueño con frijoles, arroz, carne, chorizo y más.',
      tiempo: '120 min', dificultad: 'Difícil',
      ingredientes: [
        '2 tazas de frijoles rojos', '200g de chicharrón', '200g de carne molida',
        '2 chorizos antioqueños', '2 huevos', '2 tazas de arroz blanco',
        '1 aguacate', '2 arepas', 'Hogao', 'Sal y comino'
      ],
      pasos: [
        'Cocinar los frijoles remojados con ajo, comino y sal.',
        'Preparar el hogao sofriendo tomate y cebolla hasta dorar.',
        'Agregar el hogao a los frijoles y dejar espesar.',
        'Freír el chicharrón hasta que esté crujiente.',
        'Cocinar la carne molida con hogao y condimentos.',
        'Asar los chorizos a la plancha y freír los huevos.',
        'Servir todo junto con arroz, arepa y aguacate.'
      ],
      youtubeUrl: 'https://www.youtube.com/watch?v=ejemplo2'
    },
    // ── CARIBE ──────────────────────────────────────────────────
    {
      id: 3,
      nombre: 'Sancocho de Gallina',
      region: 'Caribe',
      imagen: 'assets/images/sancocho.jpg',
      descripcion: 'Contundente sopa de gallina criolla con plátano, yuca y ñame.',
      tiempo: '90 min', dificultad: 'Media',
      ingredientes: [
        '1 gallina criolla en presas', '2 plátanos verdes', '500g de yuca',
        '300g de ñame', '2 mazorcas', 'Cilantro y cebolla', 'Ajo, comino y sal'
      ],
      pasos: [
        'Marinar la gallina con ajo, comino, sal y limón por 1 hora.',
        'Hervir la gallina con cebolla y cilantro.',
        'Agregar el ñame, la yuca y el plátano verde en trozos.',
        'Incorporar las mazorcas partidas.',
        'Cocinar hasta que la gallina esté tierna (≈60 min).',
        'Servir con arroz blanco y patacones.'
      ],
      youtubeUrl: 'https://www.youtube.com/watch?v=ejemplo3'
    },
    {
      id: 4,
      nombre: 'Arepa de Huevo',
      region: 'Caribe',
      imagen: 'assets/images/arepa_huevo.jpg',
      descripcion: 'Arepa frita rellena de huevo, especialidad de Luruaco, Atlántico.',
      tiempo: '45 min', dificultad: 'Media',
      ingredientes: [
        '2 tazas de harina de maíz precocida', '1.5 tazas de agua tibia',
        '4 huevos', 'Sal al gusto', 'Aceite para freír'
      ],
      pasos: [
        'Mezclar la harina con agua tibia y sal hasta obtener masa suave.',
        'Formar arepas redondas de 1 cm de grosor.',
        'Freír en aceite caliente hasta dorar por ambos lados.',
        'Hacer un orificio y agregar el huevo crudo dentro.',
        'Volver a freír hasta que el huevo cuaje.',
        'Servir caliente con suero costeño.'
      ],
      youtubeUrl: 'https://www.youtube.com/watch?v=ejemplo4'
    },
    // ── PACÍFICO ─────────────────────────────────────────────────
    {
      id: 5,
      nombre: 'Cazuela de Mariscos',
      region: 'Pacífico',
      imagen: 'assets/images/cazuela_mariscos.jpg',
      descripcion: 'Rica cazuela con camarones, almejas y calamares en leche de coco.',
      tiempo: '50 min', dificultad: 'Media',
      ingredientes: [
        '300g de camarones', '200g de almejas', '200g de calamares',
        '1 lata de leche de coco', '1 pimentón rojo', 'Cebolla, ajo y tomate',
        'Cilantro cimarrón', 'Sal y pimienta'
      ],
      pasos: [
        'Sofreír cebolla, ajo, tomate y pimentón picados.',
        'Agregar los mariscos y saltear 5 minutos.',
        'Verter la leche de coco y hervir a fuego lento.',
        'Añadir el cilantro cimarrón picado.',
        'Cocinar 10 minutos más hasta que los mariscos estén listos.',
        'Servir con arroz blanco y patacones.'
      ],
      youtubeUrl: 'https://www.youtube.com/watch?v=ejemplo5'
    },
    // ── ORINOQUÍA ────────────────────────────────────────────────
    {
      id: 6,
      nombre: 'Mamona Llanera',
      region: 'Orinoquía',
      imagen: 'assets/images/mamona.jpg',
      descripcion: 'Ternera entera asada al palo, tradición gastronómica del Llano.',
      tiempo: '240 min', dificultad: 'Difícil',
      ingredientes: [
        'Costillas de ternera', 'Sal gruesa', 'Limón',
        'Ajo machacado', 'Mantequilla de vaca', 'Leña de madera dura'
      ],
      pasos: [
        'Limpiar y preparar la ternera para el asado.',
        'Salar abundantemente con sal gruesa por ambos lados.',
        'Clavar en palos de madera sobre las brasas.',
        'Asar a fuego indirecto 3-4 horas girando periódicamente.',
        'Untar con mantequilla y ajo durante la cocción.',
        'Servir con yuca, plátano y ají llanero.'
      ],
      youtubeUrl: 'https://www.youtube.com/watch?v=ejemplo6'
    },
    // ── AMAZONÍA ─────────────────────────────────────────────────
    {
      id: 7,
      nombre: 'Pirarucú al Ajillo',
      region: 'Amazonía',
      imagen: 'assets/images/pirarucu.jpg',
      descripcion: 'Filete del pez más grande de la Amazonía preparado al ajillo.',
      tiempo: '40 min', dificultad: 'Fácil',
      ingredientes: [
        '500g de filete de pirarucú', '6 dientes de ajo',
        'Jugo de 2 limones', 'Aceite de oliva', 'Cilantro fresco',
        'Sal, pimienta y comino'
      ],
      pasos: [
        'Marinar el pescado con limón, ajo, sal y comino 20 minutos.',
        'Calentar aceite y dorar los ajos laminados.',
        'Agregar el filete y cocinar 4 minutos por lado.',
        'Bañar con el jugo de la marinada y dejar reducir.',
        'Finalizar con cilantro fresco picado.',
        'Servir con arroz con coco y frutas tropicales.'
      ],
      youtubeUrl: 'https://www.youtube.com/watch?v=ejemplo7'
    },
    // ── INSULAR ──────────────────────────────────────────────────
    {
      id: 8,
      nombre: 'Rondón Isleño',
      region: 'Insular',
      imagen: 'assets/images/rondon.jpg',
      descripcion: 'Guiso de mariscos con leche de coco típico de San Andrés.',
      tiempo: '60 min', dificultad: 'Media',
      ingredientes: [
        '300g de caracol pala', '200g de cangrejo', '2 latas de leche de coco',
        '1 plátano verde', '1 fruta del pan', 'Ñame y yuca',
        'Tomillo, albahaca y ají chombo', 'Sal y pimienta'
      ],
      pasos: [
        'Hervir la leche de coco con tomillo y albahaca.',
        'Agregar el caracol y el cangrejo limpios.',
        'Incorporar la yuca, el ñame y la fruta del pan.',
        'Añadir el plátano verde y ají chombo al gusto.',
        'Cocinar a fuego lento 40 minutos hasta que todo esté tierno.',
        'Rectificar sal y servir bien caliente.'
      ],
      youtubeUrl: 'https://www.youtube.com/watch?v=ejemplo8'
    }
  ];

  getAll(): Recipe[] { return this.recetas; }

  getByRegion(region: string): Recipe[] {
    if (region === 'Todas') return this.recetas;
    return this.recetas.filter(r => r.region === region);
  }

  getById(id: number): Recipe | undefined {
    return this.recetas.find(r => r.id === id);
  }

  search(term: string): Recipe[] {
    const t = term.toLowerCase();
    return this.recetas.filter(r =>
      r.nombre.toLowerCase().includes(t) ||
      r.region.toLowerCase().includes(t) ||
      r.ingredientes.some(i => i.toLowerCase().includes(t))
    );
  }
}