//Write a function to find the nth newman–shanks–williams prime number.
function newman_prime(n){
 //n is the number of primes to find
    let primes = [];
    let p = 2;
    while (primes.length < n) {
        let isPrime = true;
        for (let i = 0; i < primes.length; i++) {
            if (primes[i] * primes[i] > p) {
                break;
            }
            if (p % primes[i] === 0) {
                isPrime = false;
                break;
            }
        }
        if (isPrime) {
            primes.push(p);
        }
        p++;
    }
    return primes[primes.length - 1];
} // This function will return the nth prime number