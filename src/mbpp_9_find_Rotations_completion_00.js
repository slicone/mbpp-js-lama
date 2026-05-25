//Write a jsthon function to find the minimum number of rotations (greater than 0) required to get the same string.
function find_Rotations(str){
 
    let n = str.length;
    let ans = 0;
    for(let i = 0; i < n; i++){
        ans = Math.max(ans, i);
    }
    return ans;
}
