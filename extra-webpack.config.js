const singleSpaAngularWebpack = require('single-spa-angular/lib/webpack').default;

module.exports = (config, options) => {
  const singleSpaWebpackConfig = singleSpaAngularWebpack(config, options);

  singleSpaWebpackConfig.output.library = 'test-single-spa-hijo';
  singleSpaWebpackConfig.output.libraryTarget = 'umd';
  singleSpaWebpackConfig.output.filename = 'main.single-spa.js';
  singleSpaWebpackConfig.output.publicPath = 'http://localhost:4000/';

  return singleSpaWebpackConfig;
};