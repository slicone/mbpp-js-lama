//Write a function to find the first adverb ending with ly and its positions in a given string.
function find_adverbs(text){
 
    var adverbs = [];
    var words = text.split(' ');
    for(var i=0; i<words.length; i++){
        if(words[i].endsWith('ly') && words[i].length > 4){
            adverbs.push(words[i]);
        }
    }
    return adverbs;
}
