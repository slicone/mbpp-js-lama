//Write a jsthon function to count the number of substrings with the sum of digits equal to their length.
function count_Substrings(s){
 
    let count = 0;
    for(let i = 0; i < s.length; i++){
        for(let j = i + 1; j <= s.length; j++){
            let sum = 0;
            for(let k = 0; k < s[i].length; k++){
                sum += s[i].charCodeAt(k) - 48;
            }
            if(sum == j - i){
                count++;
            }
        }
    }
    return count;
}
