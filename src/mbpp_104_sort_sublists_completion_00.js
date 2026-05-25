//Write a function to sort each subarray of strings in a given array of arrays.
function sort_sublists(input_list){
 
    // Loop through each sublist in the input list
    for (let i = 0; i < input_list.length; i++) {
        // Loop through each element in the current sublist
        for (let j = 0; j < input_list[i].length; j++) {
            // Use the sort method to sort the current element
            input_list[i][j].sort();
        }
    }
    // Return the modified input list
    return input_list;
}
