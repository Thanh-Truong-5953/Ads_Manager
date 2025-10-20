const express = require('express');
const router = express.Router();
const adController = require('../controllers/adController');
const auth = require('../middleware/authMiddleware');

router.use(auth);

router.post('/', adController.create);
router.get('/', adController.list);
router.get('/:id', adController.getById);
router.put('/:id', adController.update);
router.delete('/:id', adController.remove);

module.exports = router;
