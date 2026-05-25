//Write a function to find the cumulative sum of all the values that are present in the given array of arrays.
function cummulative_sum(test_list){
 
    let sum = 0; 
    for(let i=0;i<test_list.length;i++){ 
        for(let j=0;j<test_list[i].length;j++){ 
            sum = sum + test_list[i][j]; 
        } 
    } 
    return sum; 
} 
