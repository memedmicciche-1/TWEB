const game_lineupController = require('../controllers/gamelineup');
var express = require('express');
var router = express.Router();
/**
 * Insert a new game lineup.
 *
 * @param {Object} req - Express request object.
 * @param {Object} res - Express response object.
 */
router.post('/insert', game_lineupController.insertGameLineup);
/**
 * Route to get the lineup for a specific game and club.
 *
 * @param {number} game_id - The ID of the game.
 * @param {number} club_id - The ID of the club.
 */
router.get('/:game_id/:club_id', game_lineupController.getLineupByGameAndClub);


/**
 * Delete a game lineup by its ID.
 *
 * @param {Object} req - Express request object.
 * @param {Object} res - Express response object.
 */
router.delete('/delete/:game_id', game_lineupController.deleteGameLineup);

module.exports = router;