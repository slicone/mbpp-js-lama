//Write a function to find nth centered hexagonal number.
function centered_hexagonal_number(n){
 
    let sum = 0;
    for(let i = 1; i <= n; i++){
        sum += i * Math.pow(3, i - 1);
    }
    return sum;
}
