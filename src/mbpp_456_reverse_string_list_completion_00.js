//Write a function to reverse each string in a given array of string values.
function reverse_string_list(stringlist){
 
    return stringlist.map(s => s.split("").reverse().join(""));}