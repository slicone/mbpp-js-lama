//Write a function to pack consecutive duplicates of a given array elements into subarrays.
function pack_consecutive_duplicates(list1){
 
    // Initialize an empty array to store the result
    let result = [];
    // Initialize an empty array to store the current subarray
    let current_subarray = [];
    // Initialize a variable to store the current element
    let current_element = list1[0];
    // Initialize a variable to store the count of consecutive duplicates
    let count = 1;
    // Iterate over the list
    for (let i = 1; i < list1.length; i++) {
        // If the current element is the same as the previous element, increment the count
        if (list1[i] === current_element) {
            count++;
        } 
        // If the current element is different from the previous element, 
        // append the current subarray to the result and reset the current subarray and element
        else {
            // If the count is greater than 1, append the current subarray to the result
            if (count > 1) {
                result.push(current_subarray);
            }
            // Reset the current subarray and element
            current_subarray = [current_element];
            current_element = list1[i];
            count = 1;
        }
    }
    // Append the last subarray to the result
    // If the count is greater than 1, append the last subarray to the result
    if (count > 1) {
        result.push(current_subarray);
    }
    // Return the result
    return result;
}
