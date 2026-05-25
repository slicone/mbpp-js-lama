//Write a function to replace whitespaces with an underscore and vice versa in a given string.
function replace_spaces(text){
 
    return text.replace(/ /g, "_").replace(/_/g, " ");
}