const express = require('express');
const axios = require('axios');
const {options} = require("axios");
const router = express.Router();

router.get('/players', async (req, res) => {
    res.render('players', (err, html) => {
        if (err) {
            console.error('Error rendering EJS template:', err);
            res.status(500).send('Internal Server Error');
        } else {
            res.send(html);
        }
    });
});

router.get('/player', async (req, res) => {
    const playerId = req.query.id;
    try {
        const response = await axios.get(`http://localhost:8082/player/findById?id=${playerId}`);
        const player = response.data;
        // console.log("fetched data http://localhost:8082/player/findById?id="+playerId);

        const responseVal = await axios.get(`http://localhost:8082/PlayerValuation/filterByPlayerId?id=${playerId}`);
        const valuationData = responseVal.data;
        // console.log("fetched data http://localhost:8082/PlayerValuation/filterByPlayerId?id="+playerId);

        res.render('player', {
            player,
            player_id: playerId,
            valuationData: valuationData,
            calculateAge: calculateAge
        }, (err, html) => {
            if (err) {
                console.error('Error rendering EJS template:', err);
                res.status(500).send('Internal Server Error');
            } else {
                res.send(html);
            }
        });
    } catch (error) {
        console.error('Failed to fetch data:', error);
        res.status(500).send('Error in communication with the Spring Boot server');
    }
});

function calculateAge(dateOfBirth) {
    const birthday = new Date(dateOfBirth);
    const today = new Date();
    let age = today.getFullYear() - birthday.getFullYear();
    const monthDifference = today.getMonth() - birthday.getMonth();

    // Check if the birthday has not occurred yet this year
    if (monthDifference < 0 || (monthDifference === 0 && today.getDate() < birthday.getDate())) {
        age--;
    }
    return age;
}

module.exports = router;