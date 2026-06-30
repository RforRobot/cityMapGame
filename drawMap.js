import { drawCircle, drawRadial } from './mapShapes/drawBasic.js'
import { drawFarms } from './mapShapes/farms.js'
import { drawCity } from './mapShapes/city.js';
import { drawCitadel } from './mapShapes/citadel.js';
import { ctx, cx, cy } from './canvas.js';

export function drawMap(players) {

    var penW = 2;
    ctx.strokeStyle = 'rgba(40, 40, 40, 0.75)';

    // Citadel
    var citaSizeIn = Math.floor(720*32/720);
    var citaSizeOut = citaSizeIn + 3*penW;
    drawCitadel(players, penW, citaSizeIn,citaSizeOut);

    // Inner city 
    var innerSizeIn = Math.floor(720*107/720);
    var innerSizeOut = innerSizeIn + 2*penW;
    drawCity(players, penW, citaSizeOut,innerSizeIn,innerSizeOut);

    // Outer city    
    var outerSizeIn = Math.floor(720*228/720);
    var outerSizeOut = outerSizeIn + Math.floor(3/2*penW);
    var shift = Math.PI/players/2;    
    drawCity(2*players, penW/2, innerSizeOut, outerSizeIn,outerSizeOut, shift);


    // Farms
    var farmsSize = Math.floor(720*35/72);
    drawFarms(players, penW, outerSizeOut,farmsSize);

 
}


export function drawSVG() {
    var path = new Path2D('M 100,100 L 120,130');
    
    ctx.strokeStyle = 'rgba(40, 40, 40, 0.75)';
    ctx.lineWidth = 3;   
    ctx.stroke(path);

    
//  segment length, space length
//  ctx.setLineDash([6,6]);

}



