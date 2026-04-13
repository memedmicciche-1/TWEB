const clubGameController = require("../controllers/club-games");
var express = require('express');
var router = express.Router();

/**
 * Insert a new club game.
 *
 * @param {Object} req - Express request object.
 * @param {Object} res - Express response object.
 */
router.post('/insert', clubGameController.insertClubGame);
/**
 * Route to get opponent ID by game ID and club ID.
 *
 * @param {number} gameId - The game ID.
 * @param {number} clubId - The club ID.
 */
router.get('/clubOpponent/:gameId/:clubId', clubGameController.getOpponentId);

/**
 * Route to get club games where they were hosting.
 */
router.get('/club-games', clubGameController.getClubGamesHosting);

/**
 * Route to get paginated club games by club ID.
 *
 * @param {number} id - The club ID.
 * @param {number} page - The page number.
 */
router.get('/clubgames/:id/:page', clubGameController.getClubGames);
/**
 * Delete a club game by its ID.
 *
 * @param {Object} req - Express request object.
 * @param {Object} res - Express response object.
 */
router.delete('/delete/:game_id', clubGameController.deleteClubGame);
module.exports = router;