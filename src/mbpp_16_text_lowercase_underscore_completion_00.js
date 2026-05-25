//Write a function to that returns true if the input string contains sequences of lowercase letters joined with an underscore and false otherwise.
function text_lowercase_underscore(text){
 
    //Check if the input string contains sequences of lowercase letters joined with an underscore
    return text.toLowerCase().split('_').every(function(item){return item.length>0;});
}
