//Write a function that takes in an array and element and returns an array containing a boolean that indicates if the element is in the array and the index position of the element (or -1 if the element is not found).
function sequential_search(dlist, item){
 
    var found = false; 
    var index = -1; 
    for(var i = 0; i < dlist.length; i++){ 
        if(dlist[i] == item){ 
            found = true; 
            index = i; 
            break; 
        } 
    } 
    return [found, index]; 
} 
