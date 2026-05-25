//Write a jsthon function to find the first digit of a given number.
function first_Digit(n){
 
    if(n<10){ 
        return n; 
    } else { 
        return first_Digit(Math.floor(n/10)); 
    }
}
