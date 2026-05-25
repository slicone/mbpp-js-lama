//Write a function which given a matrix represented as an array of arrays returns the max of the n'th column.
function max_of_nth(test_list, N){
 
    let max_val = -Infinity;
    for(let i = 0; i < test_list.length; i++){
        if(i === N-1){
            max_val = Math.max(max_val, test_list[i][N-1]);
        }
    }
    return max_val;
}
