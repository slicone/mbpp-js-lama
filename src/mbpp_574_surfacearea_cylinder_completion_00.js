//Write a function to find the surface area of a cylinder.
function surfacearea_cylinder(r, h){
 
    // Check if the radius and height are valid
    if (typeof r !== 'number' || typeof h !== 'number') {
        throw new Error("Radius and height must be numbers");
    }
    if (r < 0 || h < 0) {
        throw new Error("Radius and height must be non-negative");
    }
    // Calculate the surface area
    var sa = 2 * Math.PI * r * (r + h);
    return sa;
}
