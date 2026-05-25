//Write a function to return an array of all pairs of consecutive items in a given array.
function pair_wise(l1){
 
    var arr = l1.split(' ');
    var arr2 = [];
    for(var i = 0; i < arr.length - 1; i++){
        arr2.push([arr[i], arr[i+1]]);
    }
    return arr2;
}
