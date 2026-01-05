const path = require('path');

module.exports = (env) => ({
  mode: 'production',
  entry: {
    //[env.entry]: `./K6-Testes/Testes/cliente/${env.entry}.js` //testes de cliente
    [env.entry]: `./K6-Testes/Testes/Produtos/${env.entry}.js`
  },

  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: '[name].test.js',  
    libraryTarget: 'commonjs',    
  },

  module: {
    rules: [
      {
        test: /\.js$/,
        use: 'babel-loader',
      }
    ]
  },
  externals: [
    /k6(\/.*)?/,  
    /^https?:\/\// 
  ]
});

