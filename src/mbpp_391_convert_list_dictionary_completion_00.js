//Write a function to convert more than one array to nested object.
function convert_list_dictionary(l1, l2, l3){
 
    // Check if the input lists have the same length
    if(l1.length !== l2.length || l2.length !== l3.length){
        throw new Error("Input lists must have the same length");
    }
    // Initialize an empty dictionary
    let d = {};
    // Loop through the first list
    for(let i = 0; i < l1.length; i++){
        // Loop through the second list
        for(let j = 0; j < l2.length; j++){
            // Loop through the third list
            for(let k = 0; k < l3.length; k++){
                // Add the elements to the dictionary
                d[i] = { [j]: l2[j], [k]: l3[k] };
            }
        }
    }
    // Return the dictionary
    return d;
}
