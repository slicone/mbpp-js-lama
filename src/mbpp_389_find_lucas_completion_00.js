//Write a function to find the n'th lucas number.
function find_lucas(n){
 
    let lucas = 2; 
    let result = 0; 
    while(result < n){ 
        lucas = lucas + lucas; 
        result++; 
    } 
    return lucas; 
} 
