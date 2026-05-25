//Write a jsthon function to find the volume of a triangular prism.
function find_Volume(l, b, h){
 
    //Volume of a triangular prism = Area of base * height
    var area_of_base = (l * b) / 2;
    var volume = area_of_base * h;
    return volume;
}
