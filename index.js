//const fs = require('fs');
import * as fs from 'fs';
import { say } from 'cowsay';

console.log('cho');

const cowOutput = say({ text: 'moo' });
console.log(cowOutput);

const words = ['donut', 'muffin', 'papi'];
const wordsOutput = words.join('\n');

fs.writeFile('words.txt', wordsOutput, fileWritten);

function fileWritten() {
    console.log('file written!');
}