var express = require('express');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
var macroRouter = require('./routes/macro');
var channelRouter = require('./routes/channel');
var ticketRouter = require('./routes/ticket');
var messageRouter = require('./routes/message');

var app = express();

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/macro', macroRouter);
app.use('/channel', channelRouter);
app.use('/ticket', ticketRouter);
app.use('/message', messageRouter);

module.exports = app;
