//Write a function to convert the given snake case string to camel case string.
function snake_to_camel(word){
 
    // Split the word into an array of characters
    var words = word.split("");
    // Initialize a variable to store the first letter of the first word
    var firstLetter = words[0];
    // Initialize a variable to store the rest of the words
    var restOfWords = words.slice(1);
    // Initialize a variable to store the camel case string
    var camelCaseString = firstLetter;
    // Loop through the rest of the words
    for (var i = 0; i < restOfWords.length; i++) {
        // Add the first letter of the current word to the camel case string
        camelCaseString += restOfWords[i];
        // If the current word is not the last word, add an underscore before it
        if (i < restOfWords.length - 1) {
            camelCaseString += "_";
        }
    }
    // Return the camel case string
    return camelCaseString;
}
