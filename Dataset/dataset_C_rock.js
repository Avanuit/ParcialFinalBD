// =============================================================================
// DATASET C — Toques de rock locales (bares, salas, eventos underground)
// =============================================================================
// Este arreglo contiene 20 registros heterogéneos. Su tarea es subirlo TAL CUAL
// a Firestore (colección "rawData") y luego, a partir del análisis del
// dataset, diseñar el diagrama ER en MySQL que lo represente correctamente.
// =============================================================================

const rawData = [

  // --- TOQUES (con array multivaluado de bandas) ---
  {
    tipo: "toque",
    id: "TQ001",
    nombre: "Noche de Rock en Matik-Matik",
    fecha: "2024-05-18",
    lugar: "Matik-Matik, Chapinero, Bogotá",
    bandas: ["Los Suziox", "Diamante Eléctrico", "Los Petitfellas"]
  },
  {
    tipo: "toque",
    id: "TQ002",
    nombre: "Underground Sessions",
    fecha: "2024-07-13",
    lugar: "Bar Latino, Bogotá",
    bandas: ["LOS SUZIOX", "Superlitio"]
  },
  {
    tipo: "toque",
    id: "TQ003",
    nombre: "Rock al Aire Libre",
    fecha: "2024-09-28",
    lugar: "Plaza de Bolívar, Chía",
    bandas: ["Diamante Eléctrico", "los suziox", "Superlitio"]
  },
  {
    tipo: "toque",
    id: "TQ004",
    nombre: "Rocktubre",
    fecha: "2024-10-19",
    lugar: "Teatrón, Bogotá",
    bandas: ["Los Petitfellas"]
  },

  // --- BANDAS  ---
  {
    tipo: "banda",
    id: "B001",
    nombre: "Los Suziox",
    año_fundacion: 2002
  },
  {
    tipo: "banda",
    id: "B002",
    nombre: "LOS SUZIOX",
    año_fundacion: 2002
  },
  {
    tipo: "banda",
    id: "B003",
    nombre: "los suziox",
    año_fundacion: 2002
  },
  {
    tipo: "banda",
    id: "B004",
    nombre: "Diamante Eléctrico",
    año_fundacion: 2012
  },
  {
    tipo: "banda",
    id: "B005",
    nombre: "Los Petitfellas",
    año_fundacion: 2007
  },
  {
    tipo: "banda",
    id: "B006",
    nombre: "Superlitio",
    año_fundacion: 1995
  },

  // --- PERSONAS (asistentes con campo edad inconsistente) ---
  {
    tipo: "persona",
    id: "P001",
    nombres: "Liliana Mercado",
    cedula: "1043998877",
    edad: 27
  },
  {
    tipo: "persona",
    id: "P002",
    nombres: "Hugo Hernán Salcedo",
    cedula: "8456789",
    edad: null
  },
  {
    tipo: "persona",
    id: "P003",
    nombres: "Elvira del Rosario Banquez",
    cedula: "22334455",
    edad: 0
  },
  {
    tipo: "persona",
    id: "P004",
    nombres: "Wilfrido Andrés Pineda",
    cedula: "1140998877",
    edad: "adulto"
  },
  {
    tipo: "persona",
    id: "P005",
    nombres: "Ana Lucía Yepes",
    cedula: "32112233"
  },

  // --- ASISTENCIAS (relación M:N persona-toque) ---
  {
    tipo: "asistencia",
    id: "AS001",
    persona_id: "P001",
    toque_id: "TQ001"
  },
  {
    tipo: "asistencia",
    id: "AS002",
    persona_id: "P002",
    toque_id: "TQ001"
  },
  {
    tipo: "asistencia",
    id: "AS003",
    persona_id: "P001",
    toque_id: "TQ003"
  },
  {
    tipo: "asistencia",
    id: "AS004",
    persona_id: "P003",
    toque_id: "TQ002"
  },
  {
    tipo: "asistencia",
    id: "AS005",
    persona_id: "P004",
    toque_id: "TQ004"
  }
];

// No modifique ni reordene este arreglo. Súbalo tal como está a Firestore.
// El análisis y modelado son responsabilidad suya.
export default rawData;
