//Write a function to find the directrix of a parabola.
function parabola_directrix(a, b, c){
 
    // Calculate the directrix using the formula: 
    //  x = -b / 2a
    var directrix = -b / (2 * a);
    return directrix;
}
