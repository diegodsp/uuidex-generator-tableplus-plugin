const webpack = require('webpack');
const path = require('path');

const config = {
    entry: './src/main.js',
    output: {
        path: path.resolve(__dirname, './'),
        filename: './uuidEx.js'
    },
    mode: 'production'
};

module.exports = config;
