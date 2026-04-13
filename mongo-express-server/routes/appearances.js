const appearance_controller = require('../controllers/appearances');
const express = require("express");
let router = express.Router();
router.post('/insert', appearance_controller.insertAppearance);
/**
 * Route to get paginated appearances of a player.
 *
 * @param {number} player_id - The ID of the player.
 * @param {number} page - The page number for pagination.
 */
router.get('/appearances/:player_id/:page', appearance_controller.getPaginatedAppearances);

/**
 * Route to get competition IDs by player.
 *
 * @param {number} [player_id] - The optional ID of the player.
 */
router.get('/getCompetitionIdsByPlayer/:player_id?', appearance_controller.getCompetitionIdsByPlayer);

/**
 * Route to get player IDs by competition.
 *
 * @param {string} [competition_id] - The optional ID of the competition.
 */
router.get('/getPlayerIdsByCompetition/:competition_id?', appearance_controller.getPlayerIdsByCompetition);
/**
 * Delete an appearance by its ID.
 *
 * @param {Object} req - Express request object.
 * @param {Object} res - Express response object.
 */
/**
 * Insert a new appearance.
 *
 * @param {Object} req - Express request object.
 * @param {Object} res - Express response object.
 */
router.delete('/delete/:appearance_id', appearance_controller.deleteAppearance);
module.exports = router;
