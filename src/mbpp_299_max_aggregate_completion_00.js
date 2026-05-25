//Write a function to calculate the maximum aggregate from the array of arrays.
function max_aggregate(stdata){
 
    let max = -Infinity;
    for (let i = 0; i < stdata.length; i++) {
        for (let j = 0; j < stdata[i].length; j++) {
            max = Math.max(max, stdata[i][j]);
        }
    }
    return max;
}
