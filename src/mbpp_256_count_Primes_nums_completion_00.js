//Write a jsthon function that takes in a non-negative number and returns the number of prime numbers less than the given non-negative number.
function count_Primes_nums(n){
 
    let primes = [];
    for(let i = 2; i < n; i++){
        if(isPrime(i)){
            primes.push(i);
        }
    }
    return primes.length;
}
