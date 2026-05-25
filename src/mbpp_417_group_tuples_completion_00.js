//Write a function to find common first element in given array of arrays.
function group_tuples(Input){
 
    // Sort the array of arrays based on the first element of each tuple
    Input.sort(function(a, b) { return a[0] - b[0]; });
    // Initialize an empty array to store the result
    var result = [];
    // Iterate over the sorted array of arrays
    for(var i = 0; i < Input.length; i++){
        // If the array of arrays is not empty, push the first element of the current tuple to the result array
        if(Input[i].length > 0){
            result.push(Input[i][0]);
        }
    }
    // Return the result array
    return result;
}
