//Write a function to replace characters in a string.
function replace_char(str1, ch, newch){
 
    // Loop through each character in the string
    for(var i = 0; i < str1.length; i++){
        // Check if the character is equal to the character to be replaced
        if(str1[i] === ch){
            // Replace the character with the new character
            str1 = str1.substring(0, i) + newch + str1.substring(i + 1);
        }
    }
    // Return the modified string
    return str1;
}
