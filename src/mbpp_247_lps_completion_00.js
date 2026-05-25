//Write a function to find the length of the longest palindromic subsequence in the given string.
function lps(str){
 //str is the input string
    let n = str.length;
    let lps = new Array(n).fill(0);
    let i = 0;
    for(let j = 1; j < n; j++){
        if(str[i] == str[j]){
            lps[j] = lps[i] + 1;
            i++;
        }
        else if(lps[i] > 0){
            i = lps[i];
        }
        else{
            lps[j] = 0;
        }
    }
    return lps[n - 1];
}
