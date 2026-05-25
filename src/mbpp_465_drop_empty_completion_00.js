//Write a function to drop empty items from a given object.
function drop_empty(dict1){
 
    // Loop through each key in the dictionary
    for (var key in dict1) { 
        // If the value is empty, delete the key
        if (dict1[key] === '') { 
            delete dict1[key]; 
        } 
    } 
    // Return the updated dictionary
    return dict1; 
}
