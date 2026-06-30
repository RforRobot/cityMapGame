import { drawSVG, drawMap } from './drawMap.js';
import { canvas } from './HTMLelements.js';
import { players } from './engine.js';

// Wrapper
window.requestAnimFrame = (function () {
    return window.requestAnimationFrame ||
        window.webkitRequestAnimationFrame ||
        window.mozRequestAnimationFrame ||
        window.oRequestAnimationFrame ||
        window.msRequestAnimationFrame ||
        function (callback) {
            window.setTimeout(callback, 1000 / 60);
        };
})();

export var ctx = canvas.getContext('2d'); 

const backgroundImg = new Image();
backgroundImg.src = 'bgSmall.jpg';

export const canvasWidth = 1280;
export const canvasHeight = 720;
// center
export const cx = canvasWidth/2;
export const cy = canvasHeight/2;

export function drawIt() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.drawImage(backgroundImg, 0, 0);

    drawSVG();

    drawMap(players);

}

