//Write a jsthon function to check whether any value in a sequence exists in a sequence or not.
function overlapping(list1, list2){
 
    for(var i=0; i<list1.length; i++){ 
        if(list2.includes(list1[i])){ 
            return true; 
        } 
    } 
    return false; 
} 
