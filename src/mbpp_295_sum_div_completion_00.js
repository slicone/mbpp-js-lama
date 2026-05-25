//Write a function to return the sum of all divisors of a number.
function sum_div(number){
 
    let sum = 0;
    for (let i = 1; i <= number; i++) {
        if (number % i == 0) {
            sum += i;
        }
    }
    return sum;
}
