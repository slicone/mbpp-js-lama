//Write a jsthon function to identify non-prime numbers.
function is_not_prime(n){
 
    if (n <= 1) return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i == 0) return false;
    }
    return true;
}
