// =============================================================================
// DATASET B — Festivales de música (tipo Stereo Picnic, Rock al Parque, etc.)
// =============================================================================
// Este arreglo contiene 20 registros heterogéneos. Su tarea es subirlo TAL CUAL
// a Firestore (colección "rawData") y luego, a partir del análisis del
// dataset, diseñar el diagrama ER en MySQL que lo represente correctamente.
// =============================================================================

const rawData = [

  // --- FESTIVALES (con array multivaluado de bandas) ---
  {
    tipo: "festival",
    id: "FT001",
    nombre: "Festival Estéreo Picnic 2024",
    fecha: "2024-03-23",
    lugar: "Parque Simón Bolívar, Bogotá",
    bandas: ["Blink-182", "Feid", "Bomba Estéreo"]
  },
  {
    tipo: "festival",
    id: "FT002",
    nombre: "Rock al Parque",
    fecha: "2024-11-16",
    lugar: "Parque Simón Bolívar, Bogotá",
    bandas: ["Aterciopelados", "BOMBA ESTEREO"]
  },
  {
    tipo: "festival",
    id: "FT003",
    nombre: "Festival Cordillera",
    fecha: "2024-09-21",
    lugar: "Parque Simón Bolívar, Bogotá",
    bandas: ["Bomba estéreo", "Aterciopelados", "Feid"]
  },
  {
    tipo: "festival",
    id: "FT004",
    nombre: "Knotfest Colombia",
    fecha: "2024-12-07",
    lugar: "Vive Claro, Bogotá",
    bandas: ["Slipknot"]
  },

  // --- BANDAS (con alias por resolver) ---
  {
    tipo: "banda",
    id: "B001",
    nombre: "Bomba Estéreo",
    año_fundacion: 2005
  },
  {
    tipo: "banda",
    id: "B002",
    nombre: "BOMBA ESTEREO",
    año_fundacion: 2005
  },
  {
    tipo: "banda",
    id: "B003",
    nombre: "Bomba estéreo",
    año_fundacion: 2005
  },
  {
    tipo: "banda",
    id: "B004",
    nombre: "Aterciopelados",
    año_fundacion: 1992
  },
  {
    tipo: "banda",
    id: "B005",
    nombre: "Blink-182",
    año_fundacion: 1992
  },
  {
    tipo: "banda",
    id: "B006",
    nombre: "Feid",
    año_fundacion: 2018
  },

  // --- PERSONAS (asistentes con campo edad inconsistente) ---
  {
    tipo: "persona",
    id: "P001",
    nombres: "Diana Patricia Olmos",
    cedula: "1043778899",
    edad: 24
  },
  {
    tipo: "persona",
    id: "P002",
    nombres: "Heriberto Cassiani",
    cedula: "9876543",
    edad: null
  },
  {
    tipo: "persona",
    id: "P003",
    nombres: "Yarlenis Padilla",
    cedula: "1129443322",
    edad: 0
  },
  {
    tipo: "persona",
    id: "P004",
    nombres: "Rocío del Carmen Ariza",
    cedula: "22556677",
    edad: "adulto"
  },
  {
    tipo: "persona",
    id: "P005",
    nombres: "Jorge Eliécer Manga",
    cedula: "8123456"
  },

  // --- ASISTENCIAS (relación M:N persona-festival) ---
  {
    tipo: "asistencia",
    id: "AS001",
    persona_id: "P001",
    festival_id: "FT001"
  },
  {
    tipo: "asistencia",
    id: "AS002",
    persona_id: "P001",
    festival_id: "FT003"
  },
  {
    tipo: "asistencia",
    id: "AS003",
    persona_id: "P002",
    festival_id: "FT002"
  },
  {
    tipo: "asistencia",
    id: "AS004",
    persona_id: "P003",
    festival_id: "FT001"
  },
  {
    tipo: "asistencia",
    id: "AS005",
    persona_id: "P004",
    festival_id: "FT004"
  }
];

// No modifique ni reordene este arreglo. Súbalo tal como está a Firestore.
// El análisis y modelado son responsabilidad suya.
export default rawData;
