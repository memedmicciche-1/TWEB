const express = require('express');
const axios = require('axios');
const router = express.Router();




router.get('/match/:value', function(req, res, next) {
    const value = req.params.value;

    res.render('game', { value });
});
module.exports = router;