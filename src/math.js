export function polygonArea(points){if(points.length<3)return 0;let sum=0;for(let i=0;i<points.length;i++){const a=points[i],b=points[(i+1)%points.length];sum+=a.x*b.y-b.x*a.y;}return Math.abs(sum)/2;}
export function manhattan(a,b){return Math.abs(a.x-b.x)+Math.abs(a.y-b.y);}
export function samePoint(a,b){return a.x===b.x&&a.y===b.y;}
export function pointInPolygon(p,poly){let inside=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const a=poly[i],b=poly[j];if(((a.y>p.y)!==(b.y>p.y))&&(p.x<(b.x-a.x)*(p.y-a.y)/(b.y-a.y)+a.x))inside=!inside;}return inside;}
export function clamp(v,min,max){return Math.max(min,Math.min(max,v));}