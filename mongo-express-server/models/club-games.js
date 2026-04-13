var mongoose = require('mongoose');
var Schema = mongoose.Schema;

const club_game = new Schema({
    game_id: {type: Number, required: true},
    club_id: {type: Number, required: true},
    own_goals: Number,
    own_position: Number,
    own_manager_name: String,
    opponent_id: {type: Number, required: true},
    opponent_goals: Number,
    opponent_position: Number,
    opponent_manager_name: String,
    hosting: String,
    is_win: Number
});

const ClubGame = mongoose.model('ClubGame', club_game);

module.exports = ClubGame;
