//Write a function to search a string for a regex pattern. The function should return the matching subtring, a start index and an end index.
function find_literals(text, pattern){
 
    var regex = new RegExp(pattern, 'g');
    var match = text.match(regex);
    if (match) {
        return [match[0], 0, match.length];
    } else {
        return null;
    }
}
