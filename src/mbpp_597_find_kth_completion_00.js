//Write a function to find kth element from the given two sorted arrays.
function find_kth(arr1, arr2, k){
 
    let i = 0, j = 0; 
    while(i < arr1.length && j < arr2.length){ 
        if(arr1[i] < arr2[j]){ 
            i++; 
        } 
        else if(arr1[i] > arr2[j]){ 
            j++; 
        } 
        else{ 
            return arr1[i]; 
        } 
    } 
    if(i == arr1.length){ 
        return arr2[j]; 
    } 
    else if(j == arr2.length){ 
        return arr1[i]; 
    } 
    else{ 
        return arr1[i + 1]; 
    } 
} 
