const express = require('express');
const router = express.Router();
const placementController = require('../controllers/placementController');
const auth = require('../middleware/authMiddleware');
const role = require('../middleware/roleMiddleware');

router.use(auth);

router.post('/', role('ADMIN'), placementController.create);
router.get('/', placementController.list);
router.get('/:id', placementController.getById);
router.put('/:id', role('ADMIN'), placementController.update);
router.delete('/:id', role('ADMIN'), placementController.remove);

module.exports = router;
