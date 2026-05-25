//Write a function to find all possible combinations of the elements of a given array.
function combinations_list(list1){
 
    if (list1.length === 0) return [[]];
    let result = [];
    for (let i = 0; i < list1.length; i++) {
        let rest = list1.slice(0, i).concat(list1.slice(i + 1));
        for (let combination of combinations_list(rest)) {
            result.push([list1[i]].concat(combination));
        }
    }
    return result;
}
