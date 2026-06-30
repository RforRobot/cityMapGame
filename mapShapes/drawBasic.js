import { ctx, cx, cy } from '../canvas.js';

export function drawCircle(radius, alpha = 0.75, x = cx,y = cy) {
    
    ctx.strokeStyle = `rgba(40, 40, 40, ${alpha})`;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, 2 * Math.PI);
    ctx.stroke();

}

export function drawRadial(angle,from,to, alpha = 0.75, width = 1) {

    const length = to - from;
    var fx = cx + Math.cos(angle) * from;
    var fy = cy + Math.sin(angle) * from;
    var tx = fx + Math.cos(angle) * length;
    var ty = fy + Math.sin(angle) * length;
    
    ctx.lineWidth = width;    
    ctx.strokeStyle = `rgba(40, 40, 40, ${alpha})`;
    ctx.beginPath();
    ctx.moveTo(fx, fy);
    ctx.lineTo(tx, ty);
    ctx.stroke();
}