//Write a jsthon function to find the smallest power of 2 greater than or equal to n.
function next_power_of_2(n){
 
    if (n === 0) return 1;
    let i = 1;
    while (i < n) {
        i = i * 2;
    }
    return i;
}
