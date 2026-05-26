const db = require('../services/firebase.service');

const COLLECTION = 'rawData';

const getAllRawRecords = async () => {
  const snapshot = await db.collection(COLLECTION).get();
  return snapshot.docs.map((doc) => ({ firestoreId: doc.id, ...doc.data() }));
};

module.exports = { getAllRawRecords };
