//Write a function to compute the n-th power of each number in an array.
function nth_nums(nums, n){
 
    // Initialize an empty array to store the results
    let result = [];
    // Loop through each number in the array
    for (let i = 0; i < nums.length; i++) {
        // Compute the nth power of the current number
        let power = Math.pow(nums[i], n);
        // Append the result to the array
        result.push(power);
    }
    // Return the array
    return result;
}
