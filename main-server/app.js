var createError = require('http-errors');
var express = require('express');
var axios = require('axios');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
// var springBootRouter = require('./routes/springBoot');
var allgamesRouter = require('./routes/all-games');
var playersRouter = require('./routes/players');
var competitionRouter = require('./routes/competitions');
var clubsRouter = require('./routes/clubs');
var matchRouter = require('./routes/match');
var allMatchRouter = require('./routes/all-match');

var app = express();

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', indexRouter);
app.use('/users', usersRouter);
//app.use('/', springBootRouter);
app.use('/', allgamesRouter);
app.use('/', playersRouter);
app.use('/', competitionRouter);
app.use('/', clubsRouter);
app.use('/', matchRouter);
app.use('/', allMatchRouter);

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  res.status(err.status || 500);
  res.render('error');
});

// Socket.IO setup
app.setupSocketIO = function(server) {
  const io = require('socket.io')(server);

  io.on('connection', (socket) => {
    console.log('A user connected');

    socket.on('chat message', (room, msg, name) => {
      io.to(room).emit('chat message', msg, name); // Broadcast the message to all connected clients
    });

    socket.on('create or join conversation', (room, name) => {
      socket.join(room);
      io.to(room).emit('create or join conversation', name); // Broadcast the message to all connected clients
    });

    socket.on('leave room', (roomName, name) => {
      io.to(roomName).emit('chat message', "has left the conversation", name);
      socket.leave(roomName);
    });

    socket.on('disconnect', () => {
      console.log('A user disconnected');
    });
  });
};

module.exports = app;
