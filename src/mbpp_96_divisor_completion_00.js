//Write a jsthon function to find the number of divisors of a given integer.
function divisor(n){
 
    let count = 0; 
    for (let i = 1; i <= Math.sqrt(n); i++) { 
        if (n % i == 0) { 
            if (n / i == i) { 
                count++; 
            } else { 
                count++; 
                count++; 
            } 
        } 
    } 
    return count; 
}
