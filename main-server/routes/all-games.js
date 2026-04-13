const express = require('express');
const axios = require('axios');
const router = express.Router();

const fetchGames = async (page, limit) => {
    const gamesResponse = await axios.get(`http://localhost:3001/games/all-games?page=${page}&limit=${limit}`);
    return gamesResponse.data;
};

const fetchCompetitions = async () => {
    const competitionsResponse = await axios.get('http://localhost:8082/competitions/all');
    return competitionsResponse.data;
};

router.get('/all-games', async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;

        // Recupera i dati delle partite paginati
        const gamesData = await fetchGames(page, limit);
        const { games, totalPages } = gamesData;

        // Recupera i dati delle competizioni
        const competitionsData = await fetchCompetitions();

        // Crea un dizionario per un accesso rapido alle competizioni basato su competition_id
        const competitionMap = competitionsData.reduce((map, competition) => {
            map[competition.competition_id] = competition;
            return map;
        }, {});

        // Unisci i dati
        const combinedData = games.map(game => {
            const competitionDetails = competitionMap[game.competition_id];
            if (competitionDetails) {
                return { ...game, ...competitionDetails };
            }
            return game; // o gestisci il caso in cui non vi sia corrispondenza
        });

        res.status(200).json({
            page,
            limit,
            totalPages,
            combinedData
        });
    } catch (error) {
        console.error('Error combining data:', error);
        res.status(500).send('Error in communication with the servers');
    }
});

module.exports = router;
