//Write a function to flatten a given nested array structure.
function flatten_list(list1){
 
    let result = []; 
    for(let i = 0; i < list1.length; i++){ 
        if(list1[i] instanceof Array){ 
            result = result.concat(flatten_list(list1[i])); 
        } else { 
            result.push(list1[i]); 
        } 
    } 
    return result; 
} 
