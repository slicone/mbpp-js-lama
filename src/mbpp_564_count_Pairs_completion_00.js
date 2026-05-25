//Write a jsthon function which takes an array of integers and counts the number of possible unordered pairs where both elements are unequal.
function count_Pairs(arr, n){
 
    let count = 0; 
    for(let i = 0; i < n; i++){ 
        for(let j = i + 1; j < n; j++){ 
            if(arr[i] != arr[j]){ 
                count++; 
            } 
        } 
    } 
    return count; 
} 
