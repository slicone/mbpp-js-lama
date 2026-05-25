//Write a function to count the number of characters in a string that occur at the same position in the string as in the English alphabet (case insensitive).
function count_char_position(str1){
 
    // Convert the string to lower case to make the function case insensitive
    str1 = str1.toLowerCase();
    // Initialize a counter variable to store the count of characters at the same position
    let count = 0;
    // Iterate over each character in the string
    for (let i = 0; i < str1.length; i++) {
        // Check if the character is an alphabet letter
        if (/[a-z]/.test(str1[i])) {
            // Check if the character is at the same position as in the English alphabet
            if (i === str1.indexOf(str1[i])) {
                // Increment the counter
                count++;
            }
        }
    }
    // Return the count
    return count;
}
