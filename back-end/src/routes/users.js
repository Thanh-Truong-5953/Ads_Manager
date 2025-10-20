const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const auth = require('../middleware/authMiddleware');
const role = require('../middleware/roleMiddleware');

router.use(auth);

router.get('/', role('ADMIN'), userController.list);
router.get('/me', userController.me);
router.get('/:id', role('ADMIN'), userController.getById);
router.put('/:id', role('ADMIN'), userController.update);
router.delete('/:id', role('ADMIN'), userController.remove);

module.exports = router;
