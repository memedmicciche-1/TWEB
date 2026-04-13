const gameEventController = require('../controllers/game-events');
const express = require('express');
const router = express.Router();
/**
 * Insert a new game event.
 *
 * @param {Object} req - Express request object.
 * @param {Object} res - Express response object.
 */
router.post('/insert', gameEventController.insertGameEvent);
/**
 * Route to get game events by game ID.
 *
 * @param {number} game_id - The game ID.
 */
router.get('/eventsId/:game_id', gameEventController.getGameById);

/**
 * Route to get paginated club events by club ID.
 *
 * @param {number} clubId - The club ID.
 * @param {number} page - The page number.
 */
router.get('/events/:clubId/:page', gameEventController.getClubEvents);

/**
 * Route to get all game events.
 */
router.get('/game-events', gameEventController.getGameEvents);
/**
 * Delete a game event by its ID.
 *
 * @param {Object} req - Express request object.
 * @param {Object} res - Express response object.
 */
router.delete('/delete/:game_event_id', gameEventController.deleteGameEvent);
module.exports = router;
