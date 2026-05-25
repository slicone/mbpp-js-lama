//Write a function to remove characters from the first string which are present in the second string.
function remove_dirty_chars(string, second_string){
 
    let result = "";
    for(let i = 0; i < string.length; i++){
        if(second_string.indexOf(string[i]) === -1){
            result += string[i];
        }
    }
    return result;
}
