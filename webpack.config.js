const path = require('path');

module.exports = {
    mode: "development",
    
    //p5 project entries
    //entry: './src/simpleParticle/index.ts',
    entry: './src/ComplexParticle/index.ts',

    //THREE project entries
    //entry: './src/ProjThree01/index.ts',
    entry: './src/TubeLSeries/index.ts',

    
    module: {
        rules: [
            {
                test: /\.tsx?$/,
                use: 'ts-loader',
                exclude: /node_modules/,
            },
        ],
    },
    resolve: {
        extensions: ['.tsx', '.ts', '.js'],
    },
    output: {
        filename: 'bundle.js',
        path: path.resolve(__dirname, 'dist'),
    },
    devServer: {
        static: './dist',
    }
};