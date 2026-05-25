//Write a function to count the number of occurrences of a number in a given array.
function frequency(a, x){
 
    let count = 0; 
    for(let i = 0; i < a.length; i++){
        if(a[i] == x){
            count++;
        }
    }
    return count;
}
