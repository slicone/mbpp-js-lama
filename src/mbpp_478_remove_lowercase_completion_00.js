//Write a function to remove lowercase substrings from a given string.
function remove_lowercase(str1){
 
    //Use regular expression to find all lowercase substrings
    var substrings = str1.match(/[a-z]+/g);
    //Use map function to create a new string without lowercase substrings
    return substrings.map(function(str){return str.toUpperCase();});
}
