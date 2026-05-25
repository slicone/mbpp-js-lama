//Write a function to find area of a sector. The function takes the radius and angle as inputs. Function should return undefined if the angle is larger than 360 degrees.
function sector_area(r, a){
 
    if (a > 360) return undefined;
    return (Math.PI * r * r) * (a / 360);
}
