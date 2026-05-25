//Write a function to find the kth element in the given array using 1-based indexing.
function kth_element(arr, k){
 
    // Check if k is within the bounds of the array
    if(k<1 || k>arr.length){
        return "k is out of bounds";
    }
    // Return the kth element
    return arr[k-1];
}
