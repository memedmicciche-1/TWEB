var mongoose = require('mongoose');

const game = new mongoose.Schema({
    game_id: {type: Number, required: true},
    competition_id: {type: String, required: true},
    season: Number,
    round: String,
    date: Date,
    home_club_id: {type: Number, required: true},
    away_club_id: {type: Number, required: true},
    home_club_goals: Number,
    away_club_goals: Number,
    home_club_position: Number,
    away_club_position: Number,
    home_club_manager_name: String,
    away_club_manager_name: String,
    stadium: String,
    attendance: Number,
    referee: String,
    url: String,
    home_club_formation: String,
    away_club_formation: String,
    home_club_name: String,
    away_club_name: String,
    aggregate: String,
    competition_type: String
});

module.exports = mongoose.model('Game', game);
