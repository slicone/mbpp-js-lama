//Write a function to trim each array by k in the given arrays.
function trim_tuple(test_list, K){
 
    var trimmed_list = [];
    for(var i = 0; i < test_list.length; i++){
        if(i % K == 0){
            trimmed_list.push(test_list[i]);
        }
    }
    return trimmed_list;
}
