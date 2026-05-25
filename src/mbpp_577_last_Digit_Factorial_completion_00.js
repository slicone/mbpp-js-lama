//Write a jsthon function to find the last digit in factorial of a given number.
function last_Digit_Factorial(n){
 
    let factorial = 1;
    for(let i = 1; i <= n; i++){
        factorial *= i;
    }
    let last_digit = factorial % 10;
    return last_digit;
}
