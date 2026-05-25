//Write a function to reverse words seperated by spaces in a given string.
function reverse_words(s){
 
    //Split the string into an array of words
    var words = s.split(" ");
    //Reverse the order of the words
    var reversed_words = words.reverse();
    //Join the words back together with spaces in between
    return reversed_words.join(" ");
}
