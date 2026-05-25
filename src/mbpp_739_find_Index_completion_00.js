//Write a jsthon function to find the index of smallest triangular number with n digits. https://www.geeksforgeeks.org/index-of-smallest-triangular-number-with-n-digits/
function find_Index(n){
 
    let i = 1;
    let j = 1;
    let k = 1;
    let ans = 0;
    while (k <= n){
        ans = ans + i;
        i = i + j;
        j = j + 1;
        k = k + 1;
    }
    return ans;
}
