//Write a function to replace all occurrences of spaces, commas, or dots with a colon.
function replace_specialchar(text){
 
    return text.replace(/[\s,\.]/g, ':');
}
