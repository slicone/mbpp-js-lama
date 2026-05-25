//Write a function to remove all the words with k length in the given string.
function remove_length(test_str, K){
 
    let words = test_str.split(' ');
    let new_words = [];
    for(let word of words){
        if(word.length < K){
            new_words.push(word);
        }
    }
    return new_words.join(' ');
}
