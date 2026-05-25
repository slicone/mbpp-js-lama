//Write a function that takes in an array of arrays and returns an array containing the rear element of each array.
function rear_extract(test_list){
 
    // Initialize an empty array to store the rear elements.
    let rear_list = [];
    // Loop through each array in the test list.
    for (let i = 0; i < test_list.length; i++) {
        // Loop through each element in the current array.
        for (let j = test_list[i].length - 1; j >= 0; j--) {
            // Append the rear element to the rear list.
            rear_list.push(test_list[i][j]);
        }
    }
    // Return the rear list.
    return rear_list;
}
