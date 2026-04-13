const GameEvent = require("../models/game-events");


/**
 * Insert a new game event.
 *
 * @param {Object} req - Express request object.
 * @param {Object} res - Express response object.
 */
exports.insertGameEvent = async (req, res) => {
    /* #swagger.tags = ['Games_Event']
     #swagger.description = 'Insert a new game event.'
    */
    const {
        game_event_id, date, game_id, minute, type, club_id, player_id,
        description, player_in_id, player_assist_id
    } = req.body;

    const newGameEvent = new GameEvent({
        game_event_id, date, game_id, minute, type, club_id, player_id,
        description, player_in_id, player_assist_id
    });

    try {
        const savedGameEvent = await newGameEvent.save();
        res.status(201).json(savedGameEvent);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

/**
 * Get game events by game ID.
 *
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 */
exports.getGameById = async (req, res) => {
    /* #swagger.tags = ['Games_Event']
     #swagger.description = 'GET route that retrieves game data based on an id.'
    */
    const { game_id } = req.params;
    if (!Number.isInteger(parseInt(game_id, 10))) {
        return res.status(400).json({ message: 'Invalid game ID' });
    }

    try {
        const games = await GameEvent.find({ game_id: parseInt(game_id, 10) }).sort({ minute: 1 });

        if (games.length === 0) {
            return res.status(404).json({ message: 'Games not found' });
        }

        res.status(200).json(games);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

/**
 * Get paginated club events by club ID.
 *
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 */
exports.getClubEvents = async (req, res) => {
    /* #swagger.tags = ['Games_Event']
     #swagger.description = 'GET route that retrieves game data based on an id.'
    */
    const { clubId } = req.params;
    const pageStr = req.query.page || '1';
    const page = parseInt(pageStr, 10);

    if (!Number.isInteger(page) || page <= 0) {
        return res.status(400).json({ message: 'Invalid page number' });
    }

    const limit = 4;
    const skip = (page - 1) * limit;

    try {
        const events = await GameEvent.find({ club_id: clubId })
            .sort({ date: -1 })
            .skip(skip)
            .limit(limit);

        if (events.length === 0) {
            return res.status(404).json({ message: 'Events not found' });
        }

        res.status(200).json(events);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

/**
 * Get specific game events.
 *
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 */
exports.getGameEvents = async (req, res) => {
    /* #swagger.tags = ['Games_Event']
     #swagger.description = 'GET route that retrieves specific game events based on filters.'
    */
    try {
        const { type = 'Substitutions', club_id = '610', game_id = 3733612 } = req.query;

        const gameEvents = await GameEvent.find(
            { type, club_id, game_id },
            'player_id'
        );

        if (gameEvents.length === 0) {
            return res.status(404).json({ message: 'Game events not found' });
        }

        res.status(200).json(gameEvents);
    } catch (error) {
        console.error('Error fetching game events:', error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
};
/**
 * Delete a game event by its ID.
 *
 * @param {Object} req - Express request object.
 * @param {Object} res - Express response object.
 */
exports.deleteGameEvent = async (req, res) => {
    /* #swagger.tags = ['Games_Event']
     #swagger.description = ' Delete a game event by game_event_id.'
    */
    const { game_event_id } = req.params;

    try {
        const deletedGameEvent = await GameEvent.findOneAndDelete({ game_event_id });
        if (!deletedGameEvent) {
            return res.status(404).json({ message: 'Game event not found' });
        }
        res.status(200).json({ message: 'Game event deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};