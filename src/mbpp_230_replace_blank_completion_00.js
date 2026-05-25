//Write a function that takes in a string and character, replaces blank spaces in the string with the character, and returns the string.
function replace_blank(str1, char){
 
    //Check if the string is empty
    if (str1.trim() === '') {
        return char;
    }
    //Check if the character is a space
    if (char === ' ') {
        return str1;
    }
    //Replace blank spaces with the character
    return str1.replace(/\s/g, char);
}
