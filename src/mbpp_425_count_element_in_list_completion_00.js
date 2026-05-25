//Write a function to count the number of subarrays containing a particular element.
function count_element_in_list(list1, x){
 
    let count = 0; 
    for(let i = 0; i < list1.length; i++){ 
        if(list1[i] == x) { 
            count++; 
        } 
    } 
    return count; 
} 
