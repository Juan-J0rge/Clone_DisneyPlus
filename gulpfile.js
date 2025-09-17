
// praque serve esse require?. Importa modulos necessarios
const gulp = require('gulp');
const sass = require('gulp-sass')(require('sass'));
const imagemin = require('gulp-imagemin');

function styles() {
    //busca os arquivos scss
    return gulp.src('./src/styles/*scss')
    //praque serve o pipe?. Pipe é uma esteira de processos que executa um após o outro.
    .pipe(sass({ style: 'compressed' })) //comprime os arquivos
    .pipe(gulp.dest('./dist/css')); //envia os arquivos comprimidos para essa pasta
}

function images() {
    return gulp.src('./src/images/**/*')
    .pipe(imagemin()) 
    .pipe(gulp.dest('./dist/images')); 
}

exports.default = gulp.parallel(styles, images);
exports.watch = function() {
    gulp.watch('./src/styles/*scss', gulp.parallel(styles));
}