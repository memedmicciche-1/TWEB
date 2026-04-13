const Game = require('../models/games');


/**
 * Insert a new game.
 *
 * @param {Object} req - Express request object.
 * @param {Object} res - Express response object.
 */
exports.insertGame = async (req, res) => {
    /* #swagger.tags = ['Games']
     #swagger.description = 'Insert a new game.'

    */
    const {
        game_id, competition_id, season, round, date, home_club_id, away_club_id,
        home_club_goals, away_club_goals, home_club_position, away_club_position,
        home_club_manager_name, away_club_manager_name, stadium, attendance,
        referee, url, home_club_formation, away_club_formation, home_club_name,
        away_club_name, aggregate, competition_type
    } = req.body;

    const newGame = new Game({
        game_id, competition_id, season, round, date, home_club_id, away_club_id,
        home_club_goals, away_club_goals, home_club_position, away_club_position,
        home_club_manager_name, away_club_manager_name, stadium, attendance,
        referee, url, home_club_formation, away_club_formation, home_club_name,
        away_club_name, aggregate, competition_type
    });

    try {
        const savedGame = await newGame.save();
        res.status(201).json(savedGame);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};
/**
 * Get the latest games.
 *
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 */
exports.getLatestGames = async (req, res) => {
    /* #swagger.tags = ['Games']
     #swagger.description = 'Retrieve the latest game data based on the most recent game date.'

    */
    try {
        const latestGame = await Game.findOne({}, 'date').sort({date: -1});

        if (!latestGame || !latestGame.date) {
            return res.json([]);
        }

        const latestDate = latestGame.date;

        const games = await Game.find({
            home_club_name: {$ne: null, $ne: ""},
            away_club_name: {$ne: null, $ne: ""},
            aggregate: {$ne: null, $ne: ""},
            stadium: {$ne: null, $ne: ""},
            date: latestDate,
            competition_id: {$ne: null, $ne: ""}
        }, 'competition_id home_club_name away_club_name aggregate stadium date');

        const result = games.map(game => ({
            competition_id: game.competition_id,
            home_club_name: game.home_club_name,
            away_club_name: game.away_club_name,
            aggregate: game.aggregate,
            stadium: game.stadium,
            date: game.date
        }));

        res.json(result);
    } catch (err) {
        console.error(err);
        res.status(500).json({error: 'Internal Server Error'});
    }
};

/**
 * Get all games with pagination.
 *
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 */
exports.getAllGames = async (req, res) => {
    /* #swagger.tags = ['Games']
     #swagger.description = 'Retrieve all games with pagination support.'

    */
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 10;
    const skip = (page - 1) * limit;

    try {
        const games = await Game.find({
            home_club_id: {$ne: null, $ne: ""},
            away_club_id: {$ne: null, $ne: ""},
            home_club_name: {$ne: null, $ne: ""},
            away_club_name: {$ne: null, $ne: ""},
            aggregate: {$ne: null, $ne: ""},
            competition_id: {$ne: null, $ne: ""},
            date: {$ne: null, $ne: ""}
        }, 'competition_id home_club_id away_club_id home_club_name away_club_name aggregate date')
            .skip(skip)
            .limit(limit);

        const totalGames = await Game.countDocuments({
            home_club_id: {$ne: null, $ne: ""},
            away_club_id: {$ne: null, $ne: ""},
            home_club_name: {$ne: null, $ne: ""},
            away_club_name: {$ne: null, $ne: ""},
            aggregate: {$ne: null, $ne: ""},
            competition_id: {$ne: null, $ne: ""},
            date: {$ne: null, $ne: ""}
        });

        const result = games.map(game => ({
            home_club_id: game.home_club_id.toString(),
            home_club_name: game.home_club_name,
            aggregate: game.aggregate,
            away_club_name: game.away_club_name,
            away_club_id: game.away_club_id.toString(),
            date: game.date.toISOString().split('T')[0],
            competition_id: game.competition_id,
        }));

        res.json({
            page,
            limit,
            totalGames,
            totalPages: Math.ceil(totalGames / limit),
            games: result
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({error: 'Internal Server Error'});
    }
};

/**
 * Get all unique competition IDs associated with games involving a particular club.
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 */
exports.gamesCompetitionID = async function (req, res) {
    /* #swagger.tags = ['Games']
     #swagger.description = 'Retrieve all unique competition IDs for games involving a specific club.'

    */
    const club_id = req.params.clubId;

    let query = {};

    if (club_id) {
        query = {
            $or: [
                {'home_club_id': club_id},
                {'away_club_id': club_id}
            ]
        };
    }

    try {
        const games = await Game.distinct('competition_id', query);
        res.json(games);
    } catch (error) {
        res.status(500).json({error: 'Internal server error'});
    }
}

/**
 * Get all unique club IDs and names associated with a particular competition.
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 */
exports.clubsByCompetitionID = async function (req, res) {
    /* #swagger.tags = ['Games']
     #swagger.description = 'Retrieve all unique club IDs and names associated with a specific competition.'

    */const competitionId = req.params.competition_id;

    let query = {};

    if (competitionId) {
        query = {
            'competition_id': competitionId
        };
    }

    try {
        const homeClubs = await Game.find(query, { _id: 0, home_club_id: 1, home_club_name: 1 });
        const awayClubs = await Game.find(query, { _id: 0, away_club_id: 1, away_club_name: 1 });

        const allClubs = [
            ...homeClubs.map(club => ({
                club_id: club.home_club_id,
                name: club.home_club_name || "Not found"
            })),
            ...awayClubs.map(club => ({
                club_id: club.away_club_id,
                name: club.away_club_name || "Not found"
            }))
        ];

        const uniqueClubs = Array.from(new Map(allClubs.map(club => [club.club_id, club])).values());

        uniqueClubs.sort((a, b) => a.club_id - b.club_id);

        res.json(uniqueClubs);
    } catch (error) {
        console.error('Error fetching club IDs: ', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}

/**
 * Get a paginated list of games optionally filtered by club ID.
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 */
exports.getGame = async (req, res) => {
    /* #swagger.tags = ['Games']
     #swagger.description = 'Retrieve a paginated list of games, optionally filtered by a specific club ID.'

    */
    try {
        const limit = 20;
        let page = req.params.page || 1;
        const clubId = req.params.club_id;
        let games = [];

        const matchCondition = {
            $and: [
                { home_club_id: { $ne: null, $ne: "" } },
                { away_club_id: { $ne: null, $ne: "" } },
                { home_club_name: { $ne: null, $ne: "" } },
                { away_club_name: { $ne: null, $ne: "" } },
                { aggregate: { $ne: null, $ne: "" } },
                { competition_id: { $ne: null, $ne: "" } },
                { date: { $ne: null, $ne: "" } }
            ]
        };

        if (clubId) {
            matchCondition.$and.push({
                $or: [
                    { home_club_id: clubId },
                    { away_club_id: clubId }
                ]
            });
        }

        while (games.length < limit) {
            const currentGames = await Game.find(
                matchCondition,
                'game_id competition_id home_club_id away_club_id home_club_name away_club_name aggregate date stadium'
            )
                .sort({ date: -1 })
                .skip((page - 1) * limit)
                .limit(limit);

            games = games.concat(currentGames);
            page++;
        }

        if (games.length === 0) {
            return res.status(404).json({ message: 'Games not found' });
        }

        res.status(200).json(games);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Internal server error' });
    }
};

/**
 * Get the chart data for a club's goals scored or conceded over time.
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 */
async function getClubChart(req, res, isConceded = false) {
    /* #swagger.tags = ['Games']
     #swagger.description = 'Retrieve chart data for a club\'s goals scored or conceded over time.'

    */
    console.log(isConceded ? "getClubChartConceded" : "getClubChart");
    try {
        const clubId = parseInt(req.params.club_id);
        console.log("Club ID:", clubId);

        const games = await Game.aggregate([
            {
                $match: {
                    $or: [{home_club_id: clubId}, {away_club_id: clubId}],
                },
            },
            {
                $project: {
                    date: 1,
                    goals: {
                        $cond: [
                            {$eq: ["$home_club_id", clubId]},
                            isConceded ? "$away_club_goals" : "$home_club_goals",
                            isConceded ? "$home_club_goals" : "$away_club_goals",
                        ],
                    },
                },
            },
            {
                $group: {
                    _id: {date: "$date"},
                    goals: {$sum: "$goals"},
                },
            },
            {
                $sort: {"_id.date": 1},
            },
        ]).exec();
        console.log(
            isConceded ? "Aggregated Data (Conceded):" : "Aggregated Data:",
            games
        );
        res.status(200).json(games);
    } catch (err) {
        console.error(err);
        res.status(500).json({message: "Internal server error"});
    }
}

exports.getClubChart = (req, res) => getClubChart(req, res);
exports.getClubChartConceded = (req, res) => getClubChart(req, res, true);

/**
 * Get game details by its ID.
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 */
exports.getGameById = async (req, res) => {
    /* #swagger.tags = ['Games']
     #swagger.description = 'Retrieve details of a game by its ID.'

    */
    try {
        const gameId = req.params.gameId;

        const game = await Game.findOne(
            {game_id: gameId}
        );

        if (!game) {
            return res.status(404).json({message: 'Game not found'});
        }

        res.status(200).json(game);
    } catch (err) {
        console.error(err);
        res.status(500).json({message: 'Internal server error'});
    }
};

exports.getGameByCompetitionId = async (req, res) => {
    /* #swagger.tags = ['Games']
     #swagger.description = 'Retrieve a paginated list of games, optionally filtered by a specific competition ID.'

    */
    try {
        const limit = 20;
        let page = req.params.page || 1;
        const competitionId = req.params.competition_id;
        let games = [];

        const matchCondition = {
            $and: [
                { home_club_id: { $ne: null, $ne: "" } },
                { away_club_id: { $ne: null, $ne: "" } },
                { home_club_name: { $ne: null, $ne: "" } },
                { away_club_name: { $ne: null, $ne: "" } },
                { aggregate: { $ne: null, $ne: "" } },
                { competition_id: { $ne: null, $ne: "" } },
                { date: { $ne: null, $ne: "" } }
            ]
        };

        if (competitionId) {
            matchCondition.$and.push({
                competition_id: competitionId
            });
        }

        while (games.length < limit) {
            const currentGames = await Game.find(
                matchCondition,
                'game_id competition_id home_club_id away_club_id home_club_name away_club_name aggregate date stadium'
            )
                .sort({ date: -1 })
                .skip((page - 1) * limit)
                .limit(limit);

            games = games.concat(currentGames);
            page++;
        }

        if (games.length === 0) {
            return res.status(404).json({ message: 'Games not found' });
        }

        res.status(200).json(games);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Internal server error' });
    }
};




/**
 * Delete a game by its ID.
 *
 * @param {Object} req - Express request object.
 * @param {Object} res - Express response object.
 */
exports.deleteGame = async (req, res) => {
    /* #swagger.tags = ['Games']
     #swagger.description = 'Delete a game by game_id'
    */
    const { game_id } = req.params;

    try {
        const deletedGame = await Game.findOneAndDelete({ game_id });
        if (!deletedGame) {
            return res.status(404).json({ message: 'Game not found' });
        }
        res.status(200).json({ message: 'Game deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
