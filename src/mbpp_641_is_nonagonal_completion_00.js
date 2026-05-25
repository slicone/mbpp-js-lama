//Write a function to find the nth nonagonal number.
function is_nonagonal(n){
 
    let num = 1;
    let i = 1;
    while (num < n) {
        num = num * (i + 1);
        i++;
    }
    return num;
}
