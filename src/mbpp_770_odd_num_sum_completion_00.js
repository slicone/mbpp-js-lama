//Write a jsthon function to find the sum of fourth power of first n odd natural numbers.
function odd_num_sum(n){
 
    let sum = 0;
    for (let i = 1; i <= n; i += 2) {
        sum += Math.pow(i, 4);
    }
    return sum;
}
