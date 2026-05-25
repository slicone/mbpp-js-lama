//Write a jsthon function to find the sum of the product of consecutive binomial co-efficients.
function sum_Of_product(n){
 
    let sum = 0;
    for (let i = 1; i <= n; i++) {
        let product = 1;
        for (let j = 1; j <= i; j++) {
            product *= i - j + 1;
        }
        sum += product;
    }
    return sum;
}
