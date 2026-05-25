//Write a function to get the sum of the digits of a non-negative integer.
function sum_digits(n){
 
    let sum = 0;
    while(n > 0){ 
        sum += n % 10; 
        n = Math.floor(n / 10); 
    }
    return sum; 
}
