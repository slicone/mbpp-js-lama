//Write a function to remove uppercase substrings from a given string.
function remove_uppercase(str1){
 
    return str1.replace(/([A-Z])/g, function(a) { return a.toLowerCase(); });
}
