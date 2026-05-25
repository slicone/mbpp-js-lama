//Write a function that checks whether a string contains the 'a' character followed by two or three 'b' characters.
function text_match_two_three(text){
 
    if (text.length < 2) return false;
    if (text.length < 3) return false;
    for (let i = 0; i < text.length - 2; i++) {
        if (text[i] === 'a' && text[i + 1] === 'b' && text[i + 2] === 'b') return true;
    }
    return false;
}