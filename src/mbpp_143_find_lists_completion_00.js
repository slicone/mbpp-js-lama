//Write a function to find number of arrays present in the given array.
function find_lists(Input){
 
    let count = 0;
    for(let i = 0; i < Input.length; i++){
        if(Input[i] instanceof Array){
            count++;
        }
    }
    return count;
}
