//Write a function to convert a snake case string to camel case string.
function snake_to_camel(word){
 
    // Split the word into words by underscore
    var words = word.split('_');
    // Capitalize the first letter of each word
    var camel = words.map(function(word){return word.charAt(0).toUpperCase() + word.slice(1);});
    // Join the words together
    return camel.join('');
}
