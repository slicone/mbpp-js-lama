//Write a function to find the pairwise addition of the neighboring elements of the given array.
function add_pairwise(test_tup){
 
    let result = [];
    for(let i = 0; i < test_tup.length; i++){
        result.push([test_tup[i], test_tup[(i+1)%test_tup.length]]);
    }
    return result;
}
