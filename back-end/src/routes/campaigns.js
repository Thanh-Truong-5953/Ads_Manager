const express = require('express');
const router = express.Router();
const campaignController = require('../controllers/campaignController');
const auth = require('../middleware/authMiddleware');
const role = require('../middleware/roleMiddleware');

router.use(auth);

// Advertisers can create campaigns; admins can manage all
router.post('/', campaignController.create);
router.get('/', campaignController.list);
router.get('/:id', campaignController.getById);
router.put('/:id', campaignController.update);
router.delete('/:id', campaignController.remove);

module.exports = router;
