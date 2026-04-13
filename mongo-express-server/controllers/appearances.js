const Appearance = require('../models/appearances');

/**
 * Insert a new appearance.
 *
 * @param {Object} req - Express request object.
 * @param {Object} res - Express response object.
 */
exports.insertAppearance = async (req, res) => {
    /* #swagger.tags = ['Appearance']
       #swagger.description = 'Insert a new appearance.'
    */
    const {
        appearance_id, game_id, player_id, player_club_id, player_current_club_id, date,
        player_name, competition_id, yellow_cards, red_cards, goals, assists, minutes_played
    } = req.body;

    const newAppearance = new Appearance({
        appearance_id, game_id, player_id, player_club_id, player_current_club_id, date,
        player_name, competition_id, yellow_cards, red_cards, goals, assists, minutes_played
    });

    try {
        const savedAppearance = await newAppearance.save();
        res.status(201).json(savedAppearance);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

/**
 * Get paginated appearances for a specific player.
 *
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 */
exports.getPaginatedAppearances = async function (req, res) {
    /* #swagger.tags = ['Appearance']
       #swagger.description = 'GET route that retrieves paginated appearance records for a specific player based on the provided player ID. The results are sorted by date in descending order. The default pagination is set to 4 items per page. You can customize the number of items per page by passing a `limit` query parameter.'
       #swagger.parameters['player_id'] = { description: 'ID of the player whose appearances are to be retrieved.' }
       #swagger.parameters['page'] = { description: 'Page number for pagination.' }
       #swagger.parameters['limit'] = { description: 'Number of items per page (optional, default is 4).' }
       #swagger.responses[200] = { description: 'A list of appearances for the specified player.' }
       #swagger.responses[500] = { description: 'Internal server error.' }
    */

    try {
        const playerId = req.params.player_id;
        const page = parseInt(req.params.page, 10) || 1; // Default to page 1
        const limit = parseInt(req.query.limit, 10) || 4; // Default to 4 items per page
        const skip = (page - 1) * limit;

        const appearances = await Appearance.find(
            {player_id: playerId},
            'player_club_id competition_id game_id date minutes_played goals assists yellow_cards red_cards'
        )
            .sort({date: -1})
            .skip(skip)
            .limit(limit);

        const totalAppearances = await Appearance.countDocuments({player_id: playerId});

        res.json(appearances);
    } catch (error) {
        console.error('Error fetching appearances: ', error);
        res.status(500).json({error: 'Internal Server Error'});
    }
};

/**
 * Get distinct competition IDs for a specific player.
 *
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 */
exports.getCompetitionIdsByPlayer = async function (req, res) {
    /* #swagger.tags = ['Appearance']
       #swagger.description = 'GET route that retrieves distinct competition IDs for a specific player.'
       #swagger.parameters['player_id'] = { description: 'ID of the player whose competition IDs are to be retrieved.' }
       #swagger.responses[200] = { description: 'A list of distinct competition IDs for the specified player.' }
       #swagger.responses[500] = { description: 'Internal server error.' }
    */

    try {
        const playerId = req.params.player_id;
        const query = playerId ? {player_id: playerId} : {};

        const compIds = await Appearance.distinct('competition_id', query);

        res.json(compIds);
    } catch (error) {
        console.error('Error fetching competition IDs: ', error);
        res.status(500).json({error: 'Internal Server Error'});
    }
};

/**
 * Get distinct player IDs for a specific competition.
 *
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 */
exports.getPlayerIdsByCompetition = async function (req, res) {
    /* #swagger.tags = ['Appearance']
       #swagger.description = 'GET route that retrieves distinct player IDs for a specific competition.'
       #swagger.parameters['competition_id'] = { description: 'ID of the competition whose player IDs are to be retrieved.' }
       #swagger.responses[200] = { description: 'A list of distinct player IDs for the specified competition.' }
       #swagger.responses[500] = { description: 'Internal server error.' }
    */

    try {
        const compId = req.params.competition_id;
        const query = compId ? {competition_id: compId} : {};

        const playerIds = await Appearance.distinct('player_id', query);

        res.json(playerIds);
    } catch (error) {
        console.error('Error fetching player IDs: ', error);
        res.status(500).json({error: 'Internal Server Error'});
    }
};


/**
 * Delete an appearance by its ID.
 *
 * @param {Object} req - Express request object.
 * @param {Object} res - Express response object.
 */
exports.deleteAppearance = async (req, res) => {
    /* #swagger.tags = ['Appearance']
       #swagger.description = 'Delete an appearance by appearance_id.'
    */
    const { appearance_id } = req.params;

    try {
        const deletedAppearance = await Appearance.findOneAndDelete({ appearance_id });
        if (!deletedAppearance) {
            return res.status(404).json({ message: 'Appearance not found' });
        }
        res.status(200).json({ message: 'Appearance deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

