//Write a jsthon function that takes in an integer n and finds the sum of the first n even natural numbers that are raised to the fifth power.
function even_Power_Sum(n){
 
    let sum = 0; 
    for(let i = 1; i <= n; i++){
        if(i % 2 == 0){
            sum += Math.pow(i, 5);
        }
    }
    return sum;
}
