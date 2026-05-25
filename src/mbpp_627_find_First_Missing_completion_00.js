//Write a jsthon function to find the smallest missing number from a sorted array of natural numbers.
function find_First_Missing(array){
 
    let n = array.length;
    for(let i=0; i<n; i++){
        if(array[i] < i+1){
            return i+1;
        }
    }
    return n+1;
}
