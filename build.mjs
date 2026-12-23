import * as esbuild from 'esbuild';
await esbuild.build({ entryPoints: process.argv[2] ? [process.argv[2]] : ['src/main.js'], bundle: true, minify: !process.argv[2], format: 'iife', target: 'es2021', outfile: process.argv[3] || 'game.js', logLevel: 'warning', legalComments: 'none' });
