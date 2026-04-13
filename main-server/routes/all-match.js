var express = require('express');
var router = express.Router();

router.get('/all-match', function(req, res, next) {
    res.render('match');
});

module.exports = router;
