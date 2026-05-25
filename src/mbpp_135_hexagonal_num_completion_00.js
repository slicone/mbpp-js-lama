//Write a function to find the nth hexagonal number.
function hexagonal_num(n){
 
    let result = 0;
    for (let i = 1; i <= n; i++) {
        result += i * (2 * i - 1);
    }
    return result;
}
