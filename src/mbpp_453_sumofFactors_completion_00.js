//Write a jsthon function to find the sum of even factors of a number.
function sumofFactors(n){
 
    let sum = 0; 
    for (let i = 1; i <= Math.sqrt(n); i++) { 
        if (n % i == 0) { 
            sum += i; 
            if (i != n / i) { 
                sum += n / i; 
            } 
        } 
    } 
    return sum; 
} 
