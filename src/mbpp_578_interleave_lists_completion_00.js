//Write a function to interleave 3 arrays of the same length into a single flat array.
function interleave_lists(list1, list2, list3){
 
    let result = [];
    for(let i = 0; i < list1.length; i++){
        result.push(list1[i]);
        result.push(list2[i]);
        result.push(list3[i]);
    }
    return result;
}
