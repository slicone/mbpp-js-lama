//Write a function to remove consecutive duplicates of a given array.
function consecutive_duplicates(nums){
 
    // Initialize an empty array to store the result
    let result = [];
    // Initialize a variable to store the previous number
    let prevNum = null;
    // Iterate over the input array
    for (let num of nums) {
        // If the current number is different from the previous number, 
        // add it to the result array
        if (num !== prevNum) {
            result.push(num);
        }
        // Update the previous number
        prevNum = num;
    }
    // Return the result array
    return result;
}
