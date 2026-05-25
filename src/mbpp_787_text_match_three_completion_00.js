//Write a function that matches a string that has an a followed by three 'b'.
function text_match_three(text){
 
    return text.includes('a') && text.includes('b') && text.length > 3;
}
