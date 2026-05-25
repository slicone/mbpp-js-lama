//Write a jsthon function to find element at a given index after number of rotations.
function find_Element(arr, ranges, rotations, index){
 
    // Sort the array in ascending order
    arr.sort(function(a, b) { return a - b; });
    // Calculate the effective rotation
    var effective_rotation = rotations % arr.length;
    // Check if the index is within the bounds of the array
    if(index < 0 || index >= arr.length) {
        throw new Error("Index is out of bounds");
    }
    // Check if the index is within the range of the array
    if(index < 0 || index >= ranges.length) {
        throw new Error("Index is out of bounds");
    }
    // Check if the index is within the effective rotation range
    if(index < 0 || index >= arr.length - effective_rotation) {
        throw new Error("Index is out of bounds");
    }
    // Return the element at the given index
    return arr[index + effective_rotation];
}
