const express = require('express');
const router = express.Router();
const demandsController = require('../controllers/demands.controller');
const commentsController = require('../controllers/comments.controller');
const auth = require('../middlewares/auth');

router.get('/', demandsController.list);
router.get('/:id', demandsController.getById);
router.post('/', auth, demandsController.create);

// Aninhadas para facilitar
router.get('/:id/comments', commentsController.listByDemandId);
router.post('/:id/comments', auth, commentsController.create);

module.exports = router;
