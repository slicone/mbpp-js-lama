//Write a jsthon function to count the number of non-empty substrings of a given string.
function number_of_substrings(str){
 
    let count = 0; 
    for(let i = 0; i < str.length; i++){
        for(let j = i + 1; j <= str.length; j++){
            let substring = str.substring(i, j);
            if(substring !== "" && substring.length > 0){
                count++;
            }
        }
    }
    return count;
}
