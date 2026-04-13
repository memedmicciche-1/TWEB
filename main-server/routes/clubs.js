var express = require('express');
var router = express.Router();
const axios = require('axios');
/* GET club and clubs pages. */

router.get('/clubs', function(req, res, next) {
    res.render('clubs', (err, html) => {
        if (err) {
            console.error('Error rendering EJS template:', err);
            res.status(500).send('Internal Server Error');
        } else {
            res.send(html);
        }
    });
});

router.get('/club/:value', async function(req, res, next) {
    const value = req.params.value;

    try {
        const response = await axios.get(`http://localhost:8082/clubs/club/${value}`);
        const clubChart = await axios.get(`http://localhost:3001/games/clubChart/${value}`);
        const clubChartConceded = await axios.get(`http://localhost:3001/games/clubChartConceded/${value}`);

        res.render('club', {
            value: value, apiResponse: response.data,
            clubChartData: clubChart.data,
            clubChartConceded: clubChartConceded.data
        }, (err, html) => {
            if (err) {
                console.error('Error rendering EJS template:', err);
                res.status(500).send('Internal Server Error');
            } else {
                res.send(html);
            }
        });
    } catch (error) {
        console.error('Errore durante la chiamata API:', error);
        res.status(500).send('Si è verificato un errore durante la chiamata API');
    }
});



module.exports = router;
