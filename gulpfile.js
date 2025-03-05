import pkg from "gulp";
const { src, dest, parallel, series, watch } = pkg;

import browserSync from "browser-sync";
import bssi from "browsersync-ssi";
import webpackStream from "webpack-stream";
import webpack from "webpack";
import TerserPlugin from "terser-webpack-plugin";
import gulpSass from "gulp-sass";
import dartSass from "sass";
import sassglob from "gulp-sass-glob";
import cssnano from "cssnano";
import postCss from "gulp-postcss";
import autoprefixer from "autoprefixer";
import concat from "gulp-concat";
import rename from "gulp-rename";
import imagemin from "gulp-imagemin";
import webp from 'gulp-webp';
import svgmin from 'gulp-svgmin';
import gulpCssReplaceUrl from "gulp-css-replace-url";
const sass = gulpSass(dartSass);

// DEV CONSTANTS (please, don't commit these values)

// The absolute path to your local folder with CMS project

const PATH_TO_CMS_PROJECT =
  "C:/OpenServer/domains/cash/wp-content/themes/Cash-Theme/";

// **

function startDevServer() {
  browserSync.init({
    server: {
      baseDir: "app/",
      middleware: bssi({ baseDir: "app/", ext: ".shtml" }),
    },
    ghostMode: { clicks: false },
    notify: false,
    online: true,
  });
}

function compileScripts() {
  return src(["app/templates/**/*.js", "!app/app.min.js"])
    .pipe(
      webpackStream(
        {
          mode: "production",
          performance: { hints: false },
          module: {
            rules: [
              {
                test: /\.m?js$/,
                exclude: /(node_modules)/,
                use: {
                  loader: "babel-loader",
                  options: {
                    presets: ["@babel/preset-env"],
                    plugins: ["babel-plugin-root-import"],
                  },
                },
              },
            ],
          },
          optimization: {
            minimize: true,
            minimizer: [
              new TerserPlugin({
                terserOptions: { format: { comments: false } },
                extractComments: false,
              }),
            ],
          },
        },
        webpack
      )
    )
    .on("error", (_err) => {
      this.emit("end");
    })
    .pipe(concat("app.min.js"))
    .pipe(dest("app"))
    .pipe(browserSync.stream());
}

function compileStyles() {
  return src([`app/main.scss`, `app/templates/**/*.scss`, `!app/**/_*.scss`])
    .pipe(sassglob())
    .pipe(sass({ "include css": true }))
    .pipe(
      postCss([
        autoprefixer({ grid: "autoplace" }),
        cssnano({
          preset: ["default", { discardComments: { removeAll: true } }],
        }),
      ])
    )
    .pipe(concat("app.min.css"))
    .pipe(dest("app"))
    .pipe(browserSync.stream());
}

function startWatch() {
  watch(`app/**/*.scss`, { usePolling: true }, compileStyles);
  watch(
    ["app/**/*.js", "!app/**/*.min.js"],
    { usePolling: true },
    compileScripts
  );
  watch(`app/**/*.{shtml,woff2}`, { usePolling: true }).on(
    "change",
    browserSync.reload
  );
}

// BUILD-COPY

function copyStyles() {
  return src("app/app.min.css")
    .pipe(
      rename(function (path) {
        path.basename = "style";
        path.extname = ".css";
      })
    )
    .pipe(
      gulpCssReplaceUrl({
        replace: ["../../", ""],
      })
    )
    .pipe(
      gulpCssReplaceUrl({
        replace: ["../", ""],
      })
    )
    .pipe(
      gulpCssReplaceUrl({
        replace: ["public/", "assets/"],
      })
    )
    .pipe(
      gulpCssReplaceUrl({
        replace: ["png", "webp"],
      })
    )

    .pipe(dest(PATH_TO_CMS_PROJECT));
}

function copyScripts() {
  return src("app/app.min.js")
    .pipe(
      rename(function (path) {
        path.basename = "script";
        path.extname = ".js";
      })
    )
    .pipe(dest(PATH_TO_CMS_PROJECT));
}

// function copyImages() {
//   return src(["app/public/images/*"])
//     .pipe(imagemin())
//     .pipe(dest(`${PATH_TO_CMS_PROJECT}assets/images/`));
// }

function minImages(){
  return src(["app/public/images/*.png"])
  .pipe(imagemin())
  .pipe(webp())
  .pipe(dest(`${PATH_TO_CMS_PROJECT}assets/images/`))
}

function minSVG(){
  return src(["app/public/images/*.svg"])
  .pipe(svgmin())
  .pipe(dest(`${PATH_TO_CMS_PROJECT}assets/images/`))
}

function copyFonts() {
  return src(["app/public/fonts/*"]).pipe(
    dest(`${PATH_TO_CMS_PROJECT}assets/fonts/`)
  );
}

function startWatchForRemote() {
  watch(
    `app/**/*.scss`,
    { usePolling: true },
    series(compileStyles, copyStyles)
  );
  watch(
    ["app/**/*.js", "!app/**/*.min.js"],
    { usePolling: true },
    series(compileScripts, copyScripts)
  );
}

export const remwatch = series(
  copyStyles,
  copyScripts,
  minSVG,
  minImages,
  copyFonts,
  startWatchForRemote
);

export default series(
  compileScripts,
  compileStyles,
  parallel(startDevServer, startWatch)
);
