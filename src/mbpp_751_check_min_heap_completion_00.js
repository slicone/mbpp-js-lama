//Write a function to check if the given array represents min heap or not. https://www.geeksforgeeks.org/how-to-check-if-a-given-array-represents-a-binary-heap/
function check_min_heap(arr){
 
    // Initialize the count of min heap
    let count = 0;
    // Traverse through the array
    for(let i = 0; i < arr.length; i++){
        // If the current element is greater than its left child, it's not a min heap
        if(arr[i] > arr[i+1]){
            return false;
        }
        // If the current element is greater than its right child, it's not a min heap
        if(arr[i] > arr[i+2]){
            return false;
        }
        // Increment the count of min heap
        count++;
    }
    // If the count of min heap is equal to the total number of elements, it's a min heap
    return count == arr.length;
}
