import { drawCircle, drawRadial } from './drawBasic.js'
import { ctx, cx, cy } from '../canvas.js';


export function drawFarms(players, penW, outerSizeOut, farmsSize) {

    // Farms
    ctx.setLineDash([1,0]);
    ctx.lineWidth = Math.floor(penW/2);

    drawCircle(farmsSize,0.4);
    ctx.setLineDash([6,3]);     
    for(let i=0;i<players*4;i++){
        drawRadial(Math.PI/players/4 + i*Math.PI/players/2,outerSizeOut,farmsSize,0.4);
        // TODO: farms decor (wheat? cottages?) here
    }    
  
}




