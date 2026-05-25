//Write a jsthon function to find the maximum difference between any two elements in a given array.
function max_Abs_Diff(arr){
 
    // Sort the array in ascending order
    arr.sort(function(a,b){return a-b;});
    // Initialize the maximum difference with the first element of the array
    var max_diff = arr[0] - arr[1];
    // Iterate through the array starting from the second element
    for (var i = 1; i < arr.length; i++) {
        // Update the maximum difference if the current element is greater
        if (arr[i] - arr[i - 1] > max_diff) {
            max_diff = arr[i] - arr[i - 1];
        }
    }
    // Return the maximum difference
    return max_diff;
}
