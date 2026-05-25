//Write a function to find the maximum value in a given heterogeneous array.
function max_val(listval){
 
    let max = listval[0];
    for(let i=1;i<listval.length;i++){
        if(listval[i] > max){
            max = listval[i];
        }
    }
    return max;
}
