//Write a jsthon function that takes in a positive integer n and finds the sum of even index binomial coefficients.
function even_binomial_Coeff_Sum(n){
 
    let sum = 0;
    for(let i = 0; i < n; i++){
        if(i % 2 == 0){
            sum += Math.pow(i+1, n-i-1);
        }
    }
    return sum;
}
