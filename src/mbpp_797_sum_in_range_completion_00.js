//Write a jsthon function to find the sum of all odd natural numbers within the range l and r.
function sum_in_range(l, r){
 
    let sum = 0;
    for (let i = l; i <= r; i++) {
        if (i % 2 != 0) {
            sum += i;
        }
    }
    return sum;
}
