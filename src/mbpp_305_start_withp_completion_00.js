//Write a function to return two words from an array of words starting with letter 'p'.
function start_withp(words){
 
    return words.filter(word => word[0] === 'p');
}