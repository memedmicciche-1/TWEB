const ClubGame = require("../models/club-games");

/**
 * Insert a new club game.
 *
 * @param {Object} req - Express request object.
 * @param {Object} res - Express response object.
 */
exports.insertClubGame = async (req, res) => {
    /* #swagger.tags = ['Club_Game']
     #swagger.description = 'Insert a club game by game_id'
    */
    const {
        game_id, club_id, own_goals, own_position, own_manager_name, opponent_id,
        opponent_goals, opponent_position, opponent_manager_name, hosting, is_win
    } = req.body;

    const newClubGame = new ClubGame({
        game_id, club_id, own_goals, own_position, own_manager_name, opponent_id,
        opponent_goals, opponent_position, opponent_manager_name, hosting, is_win
    });

    try {
        const savedClubGame = await newClubGame.save();
        res.status(201).json(savedClubGame);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

/**
 * Get opponent ID for a specific game and club.
 *
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 */
exports.getOpponentId = async function (req, res) {
    /* #swagger.tags = ['Club_Game']
     #swagger.description = 'GET route that retrieves the opponent ID based on a game ID and club ID.'
    */
    const { gameId, clubId } = req.params;

    if (!gameId || !clubId) {
        return res.status(400).json({ message: 'Game ID and Club ID are required' });
    }

    try {
        const game = await ClubGame.find(
            { game_id: gameId, club_id: clubId },
            'opponent_id'
        );

        if (!game.length) {
            return res.status(404).json({ message: 'Game not found' });
        }

        res.status(200).json(game);
    } catch (err) {
        console.error('Error fetching opponent ID:', err);
        res.status(500).json({ message: 'Internal Server Error' });
    }
};

/**
 * Get club games hosting details where the club is playing at home and has own goals.
 *
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 */
exports.getClubGamesHosting = async (req, res) => {
    /* #swagger.tags = ['Club_Game']
     #swagger.description = 'GET route that retrieves club games hosting details where the club is playing at home and has own goals.'
    */
    try {
        const game = await ClubGame.find(
            { hosting: 'Home', own_goals: 1, club_id: 83 },
            'hosting own_goals'
        );

        if (!game.length) {
            return res.status(404).json({ message: 'Games not found' });
        }

        res.status(200).json(game);
    } catch (error) {
        console.error('Error fetching club games hosting details:', error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
};

/**
 * Get paginated club games for a specific club.
 *
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 */
exports.getClubGames = async (req, res) => {
    /* #swagger.tags = ['Club_Game']
     #swagger.description = 'GET route that retrieves paginated club games based on club ID.'
    */
    const { id } = req.params;
    const pageStr = req.query.page || '1';
    const page = parseInt(pageStr, 10);

    if (!id || !Number.isInteger(page) || page <= 0) {
        return res.status(400).json({ message: 'Invalid club ID or page number' });
    }

    const limit = 4; // Number of results per page
    const skip = (page - 1) * limit;

    try {
        const clubGames = await ClubGame.find({
            $or: [
                { club_id: id },
                { opponent_id: id }
            ]
        })
            .sort({ date: -1 })
            .skip(skip)
            .limit(limit);

        if (!clubGames.length) {
            return res.status(404).json({ message: 'Club games not found' });
        }

        res.status(200).json(clubGames);
    } catch (err) {
        console.error('Error fetching club games:', err);
        res.status(500).json({ message: 'Internal Server Error' });
    }
};

/**
 * Delete a club game by its ID.
 *
 * @param {Object} req - Express request object.
 * @param {Object} res - Express response object.
 */
exports.deleteClubGame = async (req, res) => {
    /* #swagger.tags = ['Club_Game']
     #swagger.description = 'Delete a club game by game_id.'
    */
    const { game_id } = req.params;

    try {
        const deletedClubGame = await ClubGame.findOneAndDelete({ game_id });
        if (!deletedClubGame) {
            return res.status(404).json({ message: 'Club game not found' });
        }
        res.status(200).json({ message: 'Club game deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
