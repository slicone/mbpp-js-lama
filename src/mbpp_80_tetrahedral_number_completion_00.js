//Write a function to find the nth tetrahedral number.
function tetrahedral_number(n){
 
    if (n < 0) {
        return 0;
    } else if (n == 0) {
        return 1;
    } else {
        return n * (n + 1) * (n + 2) / 6;
    }
}
