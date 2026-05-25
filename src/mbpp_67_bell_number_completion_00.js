//Write a function to find the number of ways to partition a set of Bell numbers.
function bell_number(n){
 // n is the number of elements in the set
    if(n == 0) return 1;
    if(n == 1) return 1;
    if(n == 2) return 2;
    let sum = 0;
    for(let i = 0; i < n; i++){
        sum += bell_number(i) * bell_number(n - i - 1);
    }
    return sum;
}
