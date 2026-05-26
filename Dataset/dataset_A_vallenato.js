// =============================================================================
// DATASET A — Conciertos vallenatos
// =============================================================================
// Este arreglo contiene 20 registros heterogéneos. Su tarea es subirlo TAL CUAL
// a Firestore (colección "rawData") y luego, a partir del análisis del
// dataset, diseñar el diagrama ER en MySQL que lo represente correctamente.
// =============================================================================

const rawData = [

  // --- CONCIERTOS (con array multivaluado de grupos) ---
  {
    tipo: "concierto",
    id: "CN001",
    nombre: "Concierto Vallenato del Año",
    fecha: "2024-04-26",
    lugar: "Coliseo Cubierto El Campín, Bogotá",
    grupos: ["Diomedes Díaz y su conjunto", "El Imperio Vallenato", "Los Hermanos Zuleta"]
  },
  {
    tipo: "concierto",
    id: "CN002",
    nombre: "Noche Vallenata",
    fecha: "2024-08-17",
    lugar: "Movistar Arena, Bogotá",
    grupos: ["Binomio de Oro", "DIOMEDES DIAZ Y SU CONJUNTO"]
  },
  {
    tipo: "concierto",
    id: "CN003",
    nombre: "Festival de la Leyenda Vallenata",
    fecha: "2024-04-29",
    lugar: "Parque de la Leyenda, Valledupar",
    grupos: ["Los Hermanos Zuleta", "El Imperio Vallenato", "Binomio de Oro"]
  },
  {
    tipo: "concierto",
    id: "CN004",
    nombre: "Vallenato en Concierto",
    fecha: "2024-11-09",
    lugar: "Plaza de Toros La Macarena, Medellín",
    grupos: ["Diomedes Diaz y su conjunto"]
  },

  // --- GRUPOS (con alias por resolver) ---
  {
    tipo: "grupo",
    id: "G001",
    nombre: "Diomedes Díaz y su conjunto",
    año_fundacion: 1976
  },
  {
    tipo: "grupo",
    id: "G002",
    nombre: "DIOMEDES DIAZ Y SU CONJUNTO",
    año_fundacion: 1976
  },
  {
    tipo: "grupo",
    id: "G003",
    nombre: "Diomedes Diaz y su conjunto",
    año_fundacion: 1976
  },
  {
    tipo: "grupo",
    id: "G004",
    nombre: "El Imperio Vallenato",
    año_fundacion: 1985
  },
  {
    tipo: "grupo",
    id: "G005",
    nombre: "Los Hermanos Zuleta",
    año_fundacion: 1968
  },
  {
    tipo: "grupo",
    id: "G006",
    nombre: "Binomio de Oro",
    año_fundacion: 1976
  },

  // --- PERSONAS (asistentes con campo edad inconsistente) ---
  {
    tipo: "persona",
    id: "P001",
    nombres: "María Fernanda Pérez",
    cedula: "1043567890",
    edad: 28
  },
  {
    tipo: "persona",
    id: "P002",
    nombres: "Jose Luis Martinez",
    cedula: "1045678901",
    edad: null
  },
  {
    tipo: "persona",
    id: "P003",
    nombres: "Carmen Rosa De La Hoz",
    cedula: "32567890",
    edad: 0
  },
  {
    tipo: "persona",
    id: "P004",
    nombres: "Andrés Felipe Castro",
    cedula: "1140112233"
  },
  {
    tipo: "persona",
    id: "P005",
    nombres: "Luz Marina Polo",
    cedula: "22987654",
    edad: "adulto"
  },

  // --- ASISTENCIAS (relación M:N persona-concierto) ---
  {
    tipo: "asistencia",
    id: "AS001",
    persona_id: "P001",
    concierto_id: "CN001"
  },
  {
    tipo: "asistencia",
    id: "AS002",
    persona_id: "P001",
    concierto_id: "CN002"
  },
  {
    tipo: "asistencia",
    id: "AS003",
    persona_id: "P002",
    concierto_id: "CN001"
  },
  {
    tipo: "asistencia",
    id: "AS004",
    persona_id: "P003",
    concierto_id: "CN003"
  },
  {
    tipo: "asistencia",
    id: "AS005",
    persona_id: "P004",
    concierto_id: "CN002"
  }
];

// No modifique ni reordene este arreglo. Súbalo tal como está a Firestore.
// El análisis y modelado son responsabilidad suya.
export default rawData;
