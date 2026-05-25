//Write a function to calculate the value of 'a' to the power 'b'.
function power(a, b){
 
    if (b == 0) return 1;
    if (b < 0) return 1 / power(a, -b);
    if (b % 2 == 0) return power(a * a, b / 2);
    return a * power(a * a, (b - 1) / 2);
}