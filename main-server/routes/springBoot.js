const express = require('express');
const axios = require('axios');
const router = express.Router();

/*
router.get('/clubs', async (req, res) => {
    try {
        const response = await axios.get('http://localhost:8082/clubs'); // Example URL for SpringBoot server
        res.send(response.data);
    } catch (error) {
        console.error('Error calling Spring Boot:', error);
        res.status(500).send('Error in communication with the Spring Boot server');
    }
});

router.get('/clubs/findByName', async (req, res) => {
    try {
        const response = await axios.get(`http://localhost:8082/clubs/findByName?name=${req.query.name}`);
        res.json(response.data);
    } catch (error) {
        console.error('Error calling Spring Boot:', error);
        res.status(500).send('Error in communication with the Spring Boot server');
    }
});

module.exports = router;
Da rivedere */
