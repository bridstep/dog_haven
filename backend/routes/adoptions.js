const express = require('express');
const router = express.Router();
const adoptionsController = require('../controllers/adoptionsController');

router.get('/', adoptionsController.getAllAdoptions);
router.get('/:id', adoptionsController.getAdoptionById);
router.post('/', adoptionsController.createAdoption);
router.put('/:id', adoptionsController.updateAdoption);
router.delete('/:id', adoptionsController.deleteAdoption);

module.exports = router;