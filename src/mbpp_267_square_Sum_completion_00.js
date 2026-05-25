//Write a jsthon function that takes in an integer n and returns the sum of the squares of the first n odd natural numbers.
function square_Sum(n){
 
    let sum = 0; 
    for (let i = 1; i <= n; i += 2) { 
        sum += i * i; 
    } 
    return sum; 
}
