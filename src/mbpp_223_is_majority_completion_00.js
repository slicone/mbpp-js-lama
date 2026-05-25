//Write a function that takes in a sorted array, its length (n), and an element and returns whether the element is the majority element in the given sorted array. (The majority element is the element that occurs more than n/2 times.)
function is_majority(arr, n, x){
 // arr is the sorted array, n is the length of the array, and x is the element to check
    let count = 0;
    for(let i = 0; i < n; i++){
        if(arr[i] === x){
            count++;
        }
    }
    return count > n/2;
} // returns true if x is the majority element, false otherwise
