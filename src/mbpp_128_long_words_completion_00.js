//Write a function to find words that are longer than n characters from a given array of words.
function long_words(n, str){
 
    // Initialize an empty array to store the words that meet the condition
    let result = [];
    // Loop through each word in the given array
    for (let word of str){
        // Check if the word is longer than n characters
        if (word.length > n){
            // If the word is longer, add it to the result array
            result.push(word);
        }
    }
    // Return the result array
    return result;
}
