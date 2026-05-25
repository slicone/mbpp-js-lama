//Write a jsthon function to count the occurence of all elements of array in an array.
function count_Occurrence(tup, lst){
 
    let count = {};
    tup.forEach(item => {
        if (count[item]) {
            count[item] += 1;
        } else {
            count[item] = 1;
        }
    });
    return count;
}
