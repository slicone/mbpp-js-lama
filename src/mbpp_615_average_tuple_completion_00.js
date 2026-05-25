//Write a function which takes an arrays of arrays and returns the average value for each subarray as an array.
function average_tuple(nums){
 
    // Initialize an empty array to store the averages
    let averages = [];
    // Loop through each subarray in the input array
    for (let subarray of nums) {
        // Calculate the sum of the subarray
        let sum = subarray.reduce((a, b) => a + b, 0);
        // Calculate the average of the subarray
        let average = sum / subarray.length;
        // Append the average to the averages array
        averages.push(average);
    }
    // Return the averages array
    return averages;
}
