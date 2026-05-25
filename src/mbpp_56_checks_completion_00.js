//Write a jsthon function to check if a given number is one less than twice its reverse.
function checks(n){
 
    let rev = 0;
    let num = n;
    while(num>0){
        rev = rev*10 + num%10;
        num = num/10;
    }
    let rev = rev*10 + n%10;
    return rev==2*n-1;
}
