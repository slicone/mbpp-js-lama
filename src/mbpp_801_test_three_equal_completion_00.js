//Write a jsthon function to count the number of equal numbers from three given integers.
function test_three_equal(x, y, z){
 
    if(x === y && y === z){ 
        return 3; 
    } else if(x === y || y === z || x === z){ 
        return 2; 
    } else { 
        return 1; 
    }
}