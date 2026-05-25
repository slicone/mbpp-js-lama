//Write a function to check whether the given number is armstrong or not.
function armstrong_number(number){
 
    let sum = 0;
    let temp = number;
    while(temp>0){
        let rem = temp%10;
        sum = sum + Math.pow(rem, number);
        temp = Math.floor(temp/10);
    }
    return sum==number;
}