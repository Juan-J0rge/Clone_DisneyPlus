
// praque serve esse require?
const gulp = require('gulp');
const sass = require('gulp-sass')(require('sass'));

function styles() {
    //busca os arquivos scss
    return gulp.src('./src/styles/*scss')
    //praque serve o pipe?
    .pipe(sass({ style: 'compressed' })) //comprime os arquivos
    .pipe(gulp.dest('./dist/css')); //envia os arquivos comprimidos para essa pasta
}

exports.default = styles;
exports.watch = function() {
    gulp.watch('./src/styles/*scss', gulp.parallel(styles));
}