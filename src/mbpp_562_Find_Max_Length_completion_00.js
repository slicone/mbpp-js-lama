//Write a jsthon function to find the length of the longest subarrays.
function Find_Max_Length(lst){
 
    let max_len = 0;
    for(let i = 0; i < lst.length; i++){
        let current_len = 1;
        for(let j = i + 1; j < lst.length; j++){
            if(lst[j] == lst[i]){
                current_len++;
            }else{
                break;
            }
            max_len = Math.max(max_len, current_len);
        }
    }
    return max_len;
}
