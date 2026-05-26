const { getAllRawRecords } = require('./dao/rawData.dao');
const { insertBand } = require('./dao/bands.dao');
const { insertVenue } = require('./dao/venues.dao');
const { insertEvent } = require('./dao/events.dao');
const { insertEventBand } = require('./dao/eventBands.dao');
const { insertPerson } = require('./dao/persons.dao');
const { insertAttendance } = require('./dao/attendances.dao');
const { transform } = require('./etl/transformer');

const run = async () => {
  console.log('ETL started.\n');

  console.log('Extracting records from Firestore...');
  const rawRecords = await getAllRawRecords();
  console.log(`Extracted ${rawRecords.length} records.\n`);

  console.log('Transforming records...');
  const { bands, venues, events, eventBandLinks, persons, attendances } = transform(rawRecords);
  console.log('Transformation complete.\n');

  console.log('Loading bands...');
  for (const band of bands) {
    await insertBand(band);
  }
  console.log(`Loaded ${bands.length} bands.`);

  console.log('Loading venues...');
  for (const [venueKey, venue] of venues.entries()) {
    const venueId = await insertVenue(venue);
    venue.venue_id = venueId;
  }
  console.log(`Loaded ${venues.size} venues.`);

  console.log('Loading events...');
  for (const event of events) {
    const venue = venues.get(event.venueKey);
    await insertEvent({ ...event, venue_id: venue.venue_id });
  }
  console.log(`Loaded ${events.length} events.`);

  console.log('Loading event-band links...');
  for (const link of eventBandLinks) {
    await insertEventBand(link);
  }
  console.log(`Loaded ${eventBandLinks.length} event-band links.`);

  console.log('Loading persons...');
  for (const person of persons) {
    await insertPerson(person);
  }
  console.log(`Loaded ${persons.length} persons.`);

  console.log('Loading attendances...');
  for (const attendance of attendances) {
    await insertAttendance(attendance);
  }
  console.log(`Loaded ${attendances.length} attendances.`);

  console.log('\nETL completed successfully.');
  process.exit(0);
};

run().catch((error) => {
  console.error('ETL failed:', error.message);
  process.exit(1);
});
