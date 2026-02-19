const express = require('express');
const router = express.Router();
const dogsController = require('../controllers/dogsController');

router.get('/', dogsController.getAllDogs);
router.get('/:id', dogsController.getDogById);
router.post('/', dogsController.createDog);
router.put('/:id', dogsController.updateDog);
router.delete('/:id', dogsController.deleteDog);

module.exports = router;