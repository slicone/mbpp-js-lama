//Write a function to put spaces between words starting with capital letters in a given string.
function capital_words_spaces(str1){
 
    let words = str1.split(' '); 
    let result = []; 
    for(let i = 0; i < words.length; i++){ 
        if(words[i][0].toUpperCase() === words[i][0]){ 
            result.push(words[i].slice(1)); 
        } else { 
            result.push(words[i]); 
        } 
    } 
    return result.join(' '); 
} 
