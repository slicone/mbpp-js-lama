//Write a function to caluclate the area of a tetrahedron.
function area_tetrahedron(side){
 
    let s = side/2;
    let area = Math.sqrt(2 * (s * s) * (s * s) * (s * s)) / 12;
    return area;
}
