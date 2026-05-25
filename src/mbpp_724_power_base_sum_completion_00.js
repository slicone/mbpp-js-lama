//Write a function that takes base and power as arguments and calculate the sum of all digits of the base to the specified power.
function power_base_sum(base, power){
 
    let sum = 0;
    while (power > 0) {
        sum += base % 10;
        base = Math.floor(base / 10);
        power = Math.floor(power / 2);
    }
    return sum;
}
