//Write a jsthon function to count the number of set bits (binary digits with value 1) in a given number.
function count_Set_Bits(n){
 
    let count = 0; 
    while(n > 0){ 
        count += n & 1; 
        n = n >> 1; 
    } 
    return count; 
} 
