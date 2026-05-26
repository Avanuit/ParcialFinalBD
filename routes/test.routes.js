const express = require("express");
const router = express.Router();
const testDao = require("../dao/test.dao");

router.get('/', testDao.getAll);
router.get('/subsection/:id', testDao.subsection);
router.get('/:id', testDao.getById);
router.post('/', testDao.create);
router.post('/:id', testDao.set);

module.exports = router;
