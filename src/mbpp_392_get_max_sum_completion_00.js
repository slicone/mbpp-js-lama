//Write a function to find the maximum sum possible by using the given equation f(n) = max( (f(n/2) + f(n/3) + f(n/4) + f(n/5)), n).
function get_max_sum(n){
 // n is the input number
    if(n <= 0) return 0;
    let max_sum = 0;
    for(let i = 1; i <= n; i++){
        max_sum = Math.max(max_sum, get_max_sum(i));
    }
    return max_sum;
}
