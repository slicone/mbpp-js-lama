//Write a jsthon function to check whether the count of divisors is even. https://www.w3resource.com/jsthon-exercises/basic/jsthon-basic-1-exercise-24.php
function count_divisors(n){
 
    let count = 0;
    for (let i = 1; i <= Math.sqrt(n); i++) {
        if (n % i == 0) {
            count++;
            if (i != n / i) {
                count++;
            }
        }
    }
    return count % 2 == 0 ? count : 0;
} 
