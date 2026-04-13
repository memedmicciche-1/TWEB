var createError = require('http-errors');
var express = require('express');
var path = require('path');
const cors = require('cors');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
var appearancesRouter = require('./routes/appearances');
var clubGamesRouter = require('./routes/club-games');
var gameEventsRouter = require('./routes/game-events');
var gameLineupsRouter = require('./routes/game-lineup');
var gamesRouter = require('./routes/games');
const swaggerUi = require('swagger-ui-express')
const swaggerFile = require('./swagger-output.json')
require('./databases/init');

var app = express();
app.use(cors()); // Abilita CORS per tutte le route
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
app.use('/appearances', appearancesRouter);
app.use('/club-games', clubGamesRouter);
app.use('/game-events', gameEventsRouter);
app.use('/game-lineup', gameLineupsRouter);
app.use('/games', gamesRouter);
app.use('/doc', swaggerUi.serve, swaggerUi.setup(swaggerFile))
// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;
