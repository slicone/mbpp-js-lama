//Write a function to find the index of the first occurrence of a given number in a sorted array.
function find_first_occurrence(A, x){
 
    let left = 0; 
    let right = A.length - 1; 
    while (left <= right) { 
        let mid = left + Math.floor((right - left) / 2); 
        if (A[mid] < x) { 
            left = mid + 1; 
        } 
        else { 
            right = mid - 1; 
        } 
    } 
    if (left == A.length) { 
        return -1; 
    } 
    else { 
        return left; 
    } 
} 
