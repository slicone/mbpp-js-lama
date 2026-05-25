//Write a function to create an array of N empty dictionaries.
function empty_list(length){
 
    var result = [];
    for(var i = 0; i < length; i++){
        result.push({}); 
    }
    return result;
}
