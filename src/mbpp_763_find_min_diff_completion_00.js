//Write a jsthon function to find the minimum difference between any two elements in a given array. https://www.geeksforgeeks.org/find-minimum-difference-pair/
function find_min_diff(arr, n){
 
    // Sort the array in ascending order
    arr.sort(function(a, b){return a-b;});
    // Initialize the minimum difference as Infinity
    var min_diff = Infinity;
    // Iterate through the array to find the minimum difference
    for (var i = 1; i < n; i++) {
        var diff = arr[i] - arr[i - 1];
        // Update the minimum difference if the current difference is smaller
        min_diff = Math.min(min_diff, diff);
    }
    // Return the minimum difference
    return min_diff;
}
