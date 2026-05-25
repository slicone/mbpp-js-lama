//Write a function to find the sum of the largest contiguous subarray in the given array.
function max_sub_array_sum(a, size){
 
    let max_sum = -Infinity;
    let current_sum = 0;
    for(let i = 0; i < size; i++){
        current_sum = Math.max(a[i], current_sum + a[i]);
        max_sum = Math.max(max_sum, current_sum);
    }
    return max_sum;
}