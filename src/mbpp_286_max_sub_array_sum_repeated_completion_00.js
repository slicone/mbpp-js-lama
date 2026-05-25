//Write a function to find the largest sum of a contiguous array in the modified array which is formed by repeating the given array k times.
function max_sub_array_sum_repeated(a, n, k){
 
    let max_sum = -Infinity; 
    let current_sum = 0; 
    let count = 0; 
    for (let i = 0; i < n; i++) { 
        current_sum += a[i]; 
        count++; 
        if (count > k) { 
            current_sum -= a[i - k]; 
            count--; 
        } 
        if (current_sum > max_sum) { 
            max_sum = current_sum; 
        } 
    } 
    return max_sum; 
} 
