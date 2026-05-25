//Write a function to check if a string is present as a substring in a given array of string values.
function find_substring(str1, sub_str){
 
    var arr = str1.split(' '); 
    for(var i=0; i<arr.length; i++){ 
        if(arr[i].includes(sub_str)){ 
            return true; 
        } 
    } 
    return false; 
}
