//Write a function to count bidirectional array pairs.
function count_bidirectional(test_list){
 
    // Initialize a variable to store the count of bidirectional pairs
    let count = 0;
    // Loop through the list
    for (let i = 0; i < test_list.length; i++) {
        // Check if the current element is a pair
        if (test_list[i] < test_list[i + 1]) {
            // If it is, increment the count
            count++;
        }
        // Check if the current element is greater than the next element
        else if (test_list[i] > test_list[i + 1]) {
            // If it is, increment the count
            count++;
        }
    }
    // Return the count
    return count;
}
