//Write a function that takes in an object and integer n and filters the object to only include entries with values greater than or equal to n.
function dict_filter(dict, n){
 
    //Use the filter function to create a new array with the desired entries
    return Array.from(dict).filter(function(value) { 
        //Check if the value is greater than or equal to n
        return value >= n; 
    });
} 
