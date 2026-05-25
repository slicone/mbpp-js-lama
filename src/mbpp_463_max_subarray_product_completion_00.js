//Write a function to find the maximum product subarray of the given array.
function max_subarray_product(arr){
 
    let max_so_far = -Infinity, max_ending_here = 0, min_so_far = Infinity, min_ending_here = 0;
    for (let i = 0; i < arr.length; i++) {
        max_ending_here = Math.max(arr[i], max_ending_here * arr[i], min_ending_here * arr[i]);
        min_ending_here = Math.min(arr[i], max_ending_here * arr[i], min_ending_here * arr[i]);
        max_so_far = Math.max(max_so_far, max_ending_here);
        min_so_far = Math.min(min_so_far, min_ending_here);
    }
    return max_so_far;
}
