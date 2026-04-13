const GameLineup = require('../models/game_lineup');

/**
 * Insert a new game lineup.
 *
 * @param {Object} req - Express request object.
 * @param {Object} res - Express response object.
 */
exports.insertGameLineup = async (req, res) => {
    /* #swagger.tags = ['Games_Lineup']
     #swagger.description = ' Insert a new game lineup.'
    */
    const {
        game_id, club_id, type, number, player_id, player_name, team_captain, position
    } = req.body;

    const newGameLineup = new Game_lineup({
        game_id, club_id, type, number, player_id, player_name, team_captain, position
    });

    try {
        const savedGameLineup = await newGameLineup.save();
        res.status(201).json(savedGameLineup);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};
/**
 * Get the lineup for a specific game and club.
 *
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 */
exports.getLineupByGameAndClub = async (req, res) => {
    /* #swagger.tags = ['Games_Lineup']
     #swagger.description = 'Retrieve the lineup for a specific game and club by their IDs.'
    */
    const {game_id, club_id} = req.params;

    if (!game_id || !club_id) {
        return res.status(400).send({message: 'game_id and club_id are required'});
    }

    try {
        const lineup = await GameLineup.find({game_id, club_id});
        if (lineup.length === 0) {
            return res.status(404).send({message: 'Lineup not found'});
        }
        res.status(200).send(lineup);
    } catch (error) {
        res.status(500).send({message: 'Server error', error});
    }
};
/**
 * Delete a game lineup by its ID.
 *
 * @param {Object} req - Express request object.
 * @param {Object} res - Express response object.
 */
exports.deleteGameLineup = async (req, res) => {
    /* #swagger.tags = ['Games_Lineup']
     #swagger.description = ' Delete a game lineup by game_id.'
    */
    const { game_id } = req.params;

    try {
        const deletedGameLineup = await Game_lineup.findOneAndDelete({ game_id });
        if (!deletedGameLineup) {
            return res.status(404).json({ message: 'Game lineup not found' });
        }
        res.status(200).json({ message: 'Game lineup deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};