var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

// Assignment routes
const courseRoute = require('./routes/course.route');
const studentRoute = require('./routes/student.route');
const courseStudentRoute = require('./routes/courseStudent.route');

var app = express();

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

// รหัสนักศึกษา 3 ตัวท้าย
const SID = "67130500121";
const base = `/${SID}/api`;

app.use(`${base}/courses`, courseRoute);
app.use(`${base}/subjects`, studentRoute);
app.use(`${base}/course-students`, courseStudentRoute);

module.exports = app;
