//Write a function that matches a word containing 'z'.
function text_match_wordz(text){
 
    // Initialize an empty array to store the words
    let words = [];
    // Split the text into words
    let words_list = text.split(' ');
    // Loop through each word in the list
    for(let word of words_list){
        // Check if the word contains 'z'
        if(word.includes('z')){
            // If it does, add it to the array of words
            words.push(word);
        }
    }
    // Return the array of words
    return words;
}
