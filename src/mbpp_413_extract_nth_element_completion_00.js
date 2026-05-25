//Write a function to extract the nth element from a given array of arrays.
function extract_nth_element(list1, n){
 
    // Check if n is a positive integer
    if (typeof n !== 'number' || n <= 0 || n % 1 !== 0) {
        throw new Error("n must be a positive integer");
    }
    
    // Check if list1 is an array
    if (!Array.isArray(list1)) {
        throw new Error("list1 must be an array");
    }
    
    // Check if n is a positive integer
    if (n <= 0 || n % 1 !== 0) {
        throw new Error("n must be a positive integer");
    }
    
    // Check if n is within the bounds of the list
    if (n > list1.length) {
        throw new Error("n is out of bounds");
    }
    
    // Return the nth element
    return list1[n-1];
}
