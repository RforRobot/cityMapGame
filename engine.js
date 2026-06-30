import { drawIt } from './canvas.js';

var keysDown = {
    ArrowLeftIsDown: false,
    ArrowUpIsDown: false,
    ArrowRightIsDown: false,
    ArrowDownIsDown: false,
};

export const players = 4;

function main(tFrame) {

    window.requestAnimFrame(main);

    drawIt();
}

// Only start the loop once the browser has loaded all DOM elements and scripts
window.addEventListener('DOMContentLoaded', () => {
    main();
});