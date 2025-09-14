// praque serve esse require?
const gulp = require('gulp');
const sass = require('gulp-sass')(require('sass'));

// praque callback?
function testeGulp(cb) {
    console.log("Ola Gulp");
    cb();
}