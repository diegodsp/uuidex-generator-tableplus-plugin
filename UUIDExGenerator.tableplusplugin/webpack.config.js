const webpack = require('webpack');
const path = require('path');

const config = {
    entry: {
        uuid4Binary: './src/uuid4Binary.js',
        uuid7Binary: './src/uuid7Binary.js',
        uuid7Text: './src/uuid7Text.js'
    },
    output: {
        path: path.resolve(__dirname, './'),
        filename: './[name].js'
    },
    mode: 'production'
};

module.exports = config;
