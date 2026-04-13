const mongoose = require('mongoose');

const mongoDB = 'mongodb://127.0.0.1:27017/soccer_data_dynamic';
mongoose.Promise = global.Promise;
connection_game_events = mongoose.connect(mongoDB, {
    checkServerIdentity: false
})
    .then(() => {
        console.log('connection to mongodb worked!');
    })
    .catch((error) => {
        console.log('connection to mongodb did not work! '
            + JSON.stringify(error));
    });
