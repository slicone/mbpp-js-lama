//Write a function to extract values between quotation marks " " of the given string.
function extract_quotation(text1){
 
    return text1.replace(/"[^"]*"/g, '$1');
}
