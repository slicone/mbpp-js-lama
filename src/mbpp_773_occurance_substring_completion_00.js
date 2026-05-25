//Write a function to find the occurrence and position of the substrings within a string. Return undefined if there is no match.
function occurance_substring(text, pattern){
 
    // Initialize the occurrence count to 0
    let count = 0;
    // Initialize the position to 0
    let position = 0;
    // Loop through the string
    while (position < text.length) {
        // Find the index of the pattern in the string
        let index = text.indexOf(pattern, position);
        // If the pattern is found
        if (index !== -1) {
            // Increment the occurrence count
            count++;
            // Update the position to the index + 1
            position = index + 1;
        } else {
            // If the pattern is not found, break the loop
            break;
        }
    }
    // Return the occurrence count and position
    return [count, position];
}
