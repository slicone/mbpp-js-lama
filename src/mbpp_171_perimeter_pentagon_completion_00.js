//Write a function to find the perimeter of a regular pentagon from the length of its sides.
function perimeter_pentagon(a){
 
    let perimeter = 0;
    for(let i = 0; i < a; i++){
        perimeter += a * Math.sqrt(25 + 10 * Math.cos(2 * Math.PI * i / 5));
    }
    return perimeter;
}
