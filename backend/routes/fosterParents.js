const express = require('express');
const router = express.Router();
const fosterParentsController = require('../controllers/fosterParentsController');

router.get('/', fosterParentsController.getAllFosterParents);
router.get('/:id', fosterParentsController.getFosterParentById);
router.post('/', fosterParentsController.createFosterParent);
router.put('/:id', fosterParentsController.updateFosterParent);
router.delete('/:id', fosterParentsController.deleteFosterParent);

module.exports = router;