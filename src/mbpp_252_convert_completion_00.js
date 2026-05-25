//Write a jsthon function to convert complex numbers to polar coordinates.
function convert(numbers){
 
    // Convert complex numbers to cartesian coordinates
    let x = numbers[0].real;
    let y = numbers[0].imag;
    let r = Math.sqrt(x*x+y*y);
    let theta = Math.atan2(y,x);
    return [r, theta];
}
