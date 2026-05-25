//Write a function that takes in an array and an integer n, and re-arranges the first n elements of the given array so that all negative elements appear before positive ones, and where the relative order among negative and positive elements is preserved.
function re_arrange_array(arr, n){
 
    // Sort the array in ascending order
    arr.sort(function(a, b) {
        if (a < b) return -1;
        if (a > b) return 1;
        return 0;
    });
    // Return the first n elements of the sorted array
    return arr.slice(0, n);
} 
