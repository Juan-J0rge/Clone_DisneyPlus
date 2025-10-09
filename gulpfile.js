// Importa os módulos necessários
const gulp = require('gulp');
const sass = require('gulp-sass')(require('sass'));
const imagemin = require('gulp-imagemin');
const uglify  = require('gulp-uglify');

// Compacta e move os scripts JS
function scripts() {
    return gulp.src('./src/scripts/*.js')
        .pipe(uglify())
        .pipe(gulp.dest('./dist/js'));
}

// Compila e comprime arquivos SCSS em CSS
function styles() {
    return gulp.src('./src/styles/*.scss')
        .pipe(sass({ outputStyle: 'compressed' }))
        .pipe(gulp.dest('./dist/css'));
}

// Otimiza as imagens
function images() {
    return gulp.src('./src/images/**/*')
        .pipe(imagemin()) 
        .pipe(gulp.dest('./dist/images')); 
}

// Exporta tarefas individuais (para poder rodar: npx gulp scripts, npx gulp styles etc.)
exports.scripts = scripts;
exports.styles = styles;
exports.images = images;

// Tarefa padrão (roda tudo junto com "npx gulp" ou "gulp")
exports.default = gulp.parallel(styles, images, scripts);

//Tarefa de observação automática
exports.watch = function() {
    gulp.watch('./src/styles/*.scss', gulp.parallel(styles));
    gulp.watch('./src/scripts/*.js', gulp.parallel(scripts));
};