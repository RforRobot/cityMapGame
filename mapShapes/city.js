import { drawCircle, drawRadial } from './drawBasic.js'
import { ctx, cx, cy } from '../canvas.js';


export function drawCity(players, penW, prevOut, sizeIn,sizeOut,shift = 0) {
   
    ctx.lineWidth = penW;
    ctx.setLineDash([1,0]);

    drawCircle(sizeIn);
    drawCircle(sizeOut);
    // district borders
    ctx.setLineDash([6,3]);     // Syntax: segment length, space length
    for(let i=0;i<players;i++){
        drawRadial(shift + i*Math.PI/players*2,prevOut,sizeIn);
        // TODO: city decor (houses?) here
    }    

}



