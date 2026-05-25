//Write a function to find the lateral surface area of a cone given radius r and the height h.
function lateralsurface_cone(r, h){
 
    // Calculate the slant height of the cone
    var slant_height = Math.sqrt(r * r + h * h);
    // Calculate the lateral surface area of the cone
    var lateral_surface_area = (1/2) * 2 * Math.PI * r * slant_height;
    return lateral_surface_area;
}
