//Write a function to rotate a given array by specified number of items to the right direction. https://www.geeksforgeeks.org/jsthon-program-right-rotate-array-n/
function rotate_right(list, m){
 
    // Get the length of the list
    var n = list.length;
    // If the list is empty, return the list as it is
    if (n == 0) return list;
    // If the list has only one element, return the list as it is
    if (n == 1) return list;
    // Create a new array to store the rotated elements
    var rotated_list = new Array(n);
    // Copy the last 'm' elements of the list to the new array
    for (var i = 0; i < m; i++) {
        rotated_list[i] = list[n - 1 - i];
    }
    // Copy the remaining elements of the list to the new array
    for (var i = 0; i < n - m; i++) {
        rotated_list[i] = list[i];
    }
    // Return the rotated list
    return rotated_list;
}
