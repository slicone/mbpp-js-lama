//Write a function to find minimum k records from array array. https://www.geeksforgeeks.org/jsthon-find-minimum-k-records-from-array-array/ - in this case a verbatim cojs of test cases
function min_k(test_list, K){
 // test_list is an array and K is an integer
    // Sort the array in ascending order
    test_list.sort(function(a, b) {
        return a - b;
    });
    // If K is greater than the length of the array, return the entire array
    if (K > test_list.length) {
        return test_list;
    }
    // If K is 1, return the first element of the array
    if (K === 1) {
        return test_list[0];
    }
    // If K is greater than 1, return the minimum K elements
    return test_list.slice(0, K);
}
