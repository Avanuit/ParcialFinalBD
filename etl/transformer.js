const BAND_CANONICAL_MAP = {
  'los suziox': { band_id: 'B001', name: 'Los Suziox', founded_year: 2002 },
  'diamante eléctrico': { band_id: 'B004', name: 'Diamante Eléctrico', founded_year: 2012 },
  'los petitfellas': { band_id: 'B005', name: 'Los Petitfellas', founded_year: 2007 },
  'superlitio': { band_id: 'B006', name: 'Superlitio', founded_year: 1995 }
};

const resolveAgeStatus = (record) => {
  if (!Object.prototype.hasOwnProperty.call(record, 'edad')) {
    return { age: null, age_status: 'not_provided' };
  }
  if (record.edad === null) {
    return { age: null, age_status: 'unknown' };
  }
  if (record.edad === 0) {
    return { age: null, age_status: 'invalid' };
  }
  if (typeof record.edad === 'string') {
    return { age: null, age_status: 'non_numeric' };
  }
  if (typeof record.edad === 'number' && record.edad > 0) {
    return { age: record.edad, age_status: 'valid' };
  }
  return { age: null, age_status: 'unknown' };
};

const parseVenue = (lugarRaw) => {
  const commaIndex = lugarRaw.indexOf(',');
  if (commaIndex === -1) return { name: lugarRaw.trim(), city: 'Unknown' };
  return {
    name: lugarRaw.substring(0, commaIndex).trim(),
    city: lugarRaw.substring(commaIndex + 1).trim()
  };
};

const transform = (rawRecords) => {
  const bandMap = new Map();
  const venueMap = new Map();
  const eventList = [];
  const personList = [];
  const attendanceList = [];
  const eventBandLinks = [];

  for (const canonicalKey of Object.keys(BAND_CANONICAL_MAP)) {
    const entry = BAND_CANONICAL_MAP[canonicalKey];
    bandMap.set(entry.band_id, entry);
  }

  for (const record of rawRecords) {
    if (record.tipo === 'toque') {
      const venue = parseVenue(record.lugar);
      const venueKey = venue.name.toLowerCase();

      if (!venueMap.has(venueKey)) {
        venueMap.set(venueKey, { name: venue.name, city: venue.city, venue_id: null });
      }

      eventList.push({
        event_id: record.id,
        name: record.nombre,
        date: record.fecha,
        venueKey
      });

      for (const rawBandName of record.bandas) {
        const normalizedName = rawBandName.trim().toLowerCase();
        const canonical = BAND_CANONICAL_MAP[normalizedName];
        if (canonical) {
          eventBandLinks.push({ event_id: record.id, band_id: canonical.band_id });
        }
      }
    }

    if (record.tipo === 'persona') {
      const { age, age_status } = resolveAgeStatus(record);
      personList.push({
        person_id: record.id,
        full_name: record.nombres,
        id_number: record.cedula,
        age,
        age_status
      });
    }

    if (record.tipo === 'asistencia') {
      attendanceList.push({
        attendance_id: record.id,
        person_id: record.persona_id,
        event_id: record.toque_id
      });
    }
  }

  return {
    bands: [...bandMap.values()],
    venues: venueMap,
    events: eventList,
    eventBandLinks,
    persons: personList,
    attendances: attendanceList
  };
};

module.exports = { transform };
