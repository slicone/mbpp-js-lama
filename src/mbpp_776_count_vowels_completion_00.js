//Write a function to count those characters which have vowels as their neighbors in the given string.
function count_vowels(test_str){
 
    let vowels = 'aeiouAEIOU';
    let count = 0;
    for(let i = 0; i < test_str.length; i++){
        for(let j = i+1; j < test_str.length; j++){
            if(vowels.includes(test_str[i]) && vowels.includes(test_str[j])){
                count++;
            }
        }
    }
    return count;
}
