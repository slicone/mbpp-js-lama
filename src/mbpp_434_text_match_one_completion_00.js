//Write a function that matches a string that has an a followed by one or more b's.
function text_match_one(text){
 
    var regex = new RegExp("a.*b", "g");
    return text.match(regex);
}
