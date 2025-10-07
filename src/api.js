const express = require('express');
const router = express.Router();

const controller = require('./controller');

router.get('/', controller.sendStatus);

router.get('/data', controller.sendData);

module.exports = router;