const gameController = require('../controllers/games');
const express = require('express');
const router = express.Router();
/**
 * Insert a new game.
 *
 * @param {Object} req - Express request object.
 * @param {Object} res - Express response object.
 */
router.post('/insert/:game_id', gameController.getGameById);
/**
 * Route to get the latest games.
 *
 */
router.get('/latest-games', gameController.getLatestGames);

/**
 * Route to get all games.
 *
 */
router.get('/all-games', gameController.getAllGames);

/**
 * Route to get games by competition ID and optional club ID.
 *
 * @param {number} clubId - The optional ID of the club.
 */
router.get('/gamesCompetition/:clubId?', gameController.gamesCompetitionID);

/**
 * Route to get clubs by competition ID.
 *
 * @param {string} competition_id - The optional ID of the competition.
 */
router.get('/clubsByCompetitionID/:competition_id?', gameController.clubsByCompetitionID);

/**
 * Route to get paginated games by club ID.
 *
 * @param {number} page - The page number for pagination.
 * @param {number} club_id - The optional ID of the club.
 */
router.get('/gamesLastPag/:page/:club_id', gameController.getGame);

/**
 * Route to get the club chart by club ID.
 *
 * @param {number} club_id - The ID of the club.
 */
router.get('/clubChart/:club_id', gameController.getClubChart);

/**
 * Route to get the club chart for conceded goals by club ID.
 *
 * @param {number} club_id - The ID of the club.
 */
router.get('/clubChartConceded/:club_id', gameController.getClubChartConceded);

/**
 * Route to get a game by its ID.
 *
 * @param {number} gameId - The ID of the game.
 */
router.get('/games/:gameId', gameController.getGameById);

/**
 * Delete a game by its ID.
 *
 * @param {Object} req - Express request object.
 * @param {Object} res - Express response object.
 */
router.delete('/delete/:game_id', gameController.deleteGame);


/**
 * Route to get paginated games by competition_id.
 *
 * @param {number} page - The page number for pagination.
 * @param {string} competition_id - The competition_id of the game.
 */
router.get('/gamesLastPagComp/:page/:competition_id', gameController.getGameByCompetitionId);

module.exports = router;
