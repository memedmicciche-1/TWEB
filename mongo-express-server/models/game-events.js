var mongoose = require('mongoose');

var Schema = mongoose.Schema;

const GameEvent = new Schema({
    game_event_id: {type: String, required: true},
    date: {type: Date},
    game_id: {type: Number},
    minute: {type: Number},
    type: {type: String},
    club_id: {type: Number},
    player_id: {type: Number, required: true},
    description: {type: String},
    player_in_id: {type: Number},
    player_assist_id: {type: Number}
});

module.exports =  mongoose.model('GameEvent', GameEvent);
