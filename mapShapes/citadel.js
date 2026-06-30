import { drawCircle, drawRadial } from './drawBasic.js'
import { ctx, cx, cy } from '../canvas.js';


export function drawCitadel(players, penW, sizeIn,sizeOut) {
   
    ctx.lineWidth = penW;
    ctx.setLineDash([1,0]);

    for(let i=0;i<players;i++){
        var angle = Math.PI/players + i*Math.PI/players*2;

        // towers
        var pos = (sizeIn + sizeOut)/2;
        ctx.lineWidth = penW;
        drawCircle(Math.floor(2.5*penW), 0.75,
            cx + Math.cos(angle) * (pos),
            cy + Math.sin(angle) * (pos)
          )
          ctx.lineWidth = penW/2;
          drawCircle(Math.floor(1.5*penW), 0.75,
          cx + Math.cos(angle) * (pos),
          cy + Math.sin(angle) * (pos)
        )

        // wall segments
        ctx.lineWidth = penW;
        var arcAdjust = angle + 0.12 ;
        var arcLengthIn = 2 * Math.PI/players - 0.24;
        var arcLengthOut = 2 * Math.PI/players - 0.24;
        ctx.beginPath();
        ctx.arc(cx, cy, sizeIn, arcAdjust, arcAdjust + arcLengthIn);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(cx, cy, sizeOut, arcAdjust, arcAdjust + arcLengthOut);
        ctx.stroke();


    }    

}



