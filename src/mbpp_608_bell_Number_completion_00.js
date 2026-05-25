//Write a jsthon function to find nth bell number.
function bell_Number(n){
 
    let ans = 0;
    for(let i = 1; i <= n; i++){
        ans += i;
    }
    return ans;
}
