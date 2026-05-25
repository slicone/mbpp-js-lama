//Write a function to find the minimum value in a given heterogeneous array.
function min_val(listval){
 
    let min = Infinity;
    for(let i = 0; i < listval.length; i++){
        if(listval[i] < min){
            min = listval[i];
        }
    }
    return min;
}
