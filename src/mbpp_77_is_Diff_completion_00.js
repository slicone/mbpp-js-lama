//Write a jsthon function to find whether a number is divisible by 11.
function is_Diff(n){
 
    let sum = 0;
    while(n>0){
        sum = sum + n%11;
        n = Math.floor(n/11);
    }
    return sum == 0;
}
