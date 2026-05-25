//Write a jsthon function to find the sum of common divisors of two given numbers.
function sum(a, b){
 
    let sum = 0;
    for (let i = 1; i <= Math.sqrt(a); i++) {
        if (a % i == 0) {
            if (b % i == 0) {
                sum += i;
                if (i != b % i) {
                    sum += b % i;
                }
            } else {
                sum += i;
            }
        }
    }
    return sum;
}
