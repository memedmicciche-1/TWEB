const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const game_lineup = new Schema({
    game_id: { type: Number, required: true },
    club_id: { type: Number, required: true },
    type: { type: String, required: true },
    number: { type: Number, required: true },
    player_id: { type: Number, required: true },
    player_name: { type: String, required: true },
    team_captain: { type: Boolean, default: false },
    position: { type: String, required: true }
});

const Game_lineup = mongoose.model('Game_lineup', game_lineup);
module.exports = Game_lineup;