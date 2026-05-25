//Write a jsthon function to find the number of numbers with an odd value when rotating a binary string the given number of times.
function odd_Equivalent(s, n){
 
    let res = 0;
    for(let i = 0; i < s.length; i++){
        if(s[i] == '0'){
            res++;
        }
    }
    return res % 2;
}