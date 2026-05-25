//Write a function to extract values between quotation marks from a string.
function extract_values(text){
 
    return text.replace(/"[^"]*"/g, function(match) {
        return match.slice(1, -1);
    });
}
