//Write a jsthon function to find the sum of the per-digit difference between two integers.
function digit_distance_nums(n1, n2){
 
    let sum = 0;
    while(n1 != n2){
        sum += Math.abs(n1 - n2);
        n1 = Math.abs(n1 - n2);
        n2 = Math.abs(n2 - n1);
    }
    return sum;
}
