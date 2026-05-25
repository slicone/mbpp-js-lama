//Write a function to join an array of multiple integers into a single integer.
function multiple_to_single(L){
//L is an array of integers
    var result = 0;
    for(var i = 0; i < L.length; i++){
        result = result * 10 + L[i];
    }
    return result;
}
