//Write a function that checks if a strings contains 'z', except at the start and end of the word.
function text_match_wordz_middle(text){
 
    // Check if the string contains 'z'
    if (text.includes('z')) {
        // Check if the string contains 'z' at the start and end of the word
        if (text.indexOf('z') === 0 && text.lastIndexOf('z') === text.length - 1) {
            return true;
        } else {
            return false;
        }
    } else {
        return false;
    }
}
