//Write a function to find the maximum difference between the number of 0s and number of 1s in any sub-string of the given binary string.
function find_length(string){
 
    let count = 0;
    let count1 = 0;
    for(let i=0; i<string.length; i++){
        if(string[i] == '0'){
            count++;
        }else{
            count1++;
        }
    }
    return Math.abs(count-count1);
}