//Write a jsthon function to find the highest power of 2 that is less than or equal to n.
function highest_Power_of_2(n){
 
    if(n == 0) return 0;
    let count = 0;
    let power = 1;
    while(power <= n){
        count++;
        power = power * 2;
    }
    return count;
}
