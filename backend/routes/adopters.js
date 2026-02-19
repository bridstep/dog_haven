const express = require('express');
const router = express.Router();
const adoptersController = require('../controllers/adoptersController');

router.get('/', adoptersController.getAllAdopters);
router.get('/:id', adoptersController.getAdopterById);
router.post('/', adoptersController.createAdopter);
router.put('/:id', adoptersController.updateAdopter);
router.delete('/:id', adoptersController.deleteAdopter);

module.exports = router;