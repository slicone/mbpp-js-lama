//Write a function to calculate the sum of perrin numbers.
function cal_sum(n){
 
    let sum = 0;
    let a = 1;
    for(let i = 1; i <= n; i++){
        sum += a;
        a = a + (a * i) / (2 + Math.floor(i / 2));
    }
    return sum;
}
