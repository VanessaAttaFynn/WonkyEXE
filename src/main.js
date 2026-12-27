import './style.css';
import { lonelyCube } from './experiments/01-lonely-cube.js';
import { wonkySnowman } from './experiments/02-wonky-snowman.js';

const experiments = [
    lonelyCube,
    wonkySnowman
];

let currentExperiment = 0;
let cleanup = null;

function show(index) {
    if (cleanup) cleanup();   // clear the old one

    currentExperiment = (index + experiments.length) % experiments.length;
    cleanup = experiments[currentExperiment]();   // start the new one, keep its cleanup
}

document.querySelector('#prev').addEventListener('click', () => show(currentExperiment - 1));
document.querySelector('#next').addEventListener('click', () => show(currentExperiment + 1));

show(0);