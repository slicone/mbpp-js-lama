//Write a jsthon function takes in an integer n and returns the sum of squares of first n even natural numbers.
function square_Sum(n){
 
    let sum = 0; 
    for (let i = 0; i < n; i++) {
        if (i % 2 == 0) {
            sum += i * i;
        }
    }
    return sum;
}
