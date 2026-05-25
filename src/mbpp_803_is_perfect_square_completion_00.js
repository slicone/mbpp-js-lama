//Write a function to check whether the given number is a perfect square or not. https://www.geeksforgeeks.org/check-if-given-number-is-perfect-square-in-cpp/
function is_perfect_square(n){
 
    if (n < 0){ 
        return false; 
    } 
    let sqrt = Math.sqrt(n); 
    return sqrt == Math.floor(sqrt); 
}
