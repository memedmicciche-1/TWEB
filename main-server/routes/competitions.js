const express = require('express');
const axios = require('axios');
const router = express.Router();

router.get('/competitions', function(req, res, next) {
    res.render('competitions');
});


router.get('/competition/:value', async function(req, res, next) {
    const value = req.params.value;

    try {
        const response = await axios.get(`http://localhost:8082/competitions/findByCompetitionId?competitionId=${value}`);

        res.render('competition', { value: value, apiResponse: response.data });
    } catch (error) {
        console.error('Errore durante la chiamata API:', error);
        res.status(500).send('Si è verificato un errore durante la chiamata API');
    }
});
module.exports = router;