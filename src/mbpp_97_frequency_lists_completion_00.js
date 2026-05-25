//Write a function to find frequency of each element in a flattened array of arrays, returned in an object.
function frequency_lists(list1){
 
    let frequency = {};
    for(let i=0; i<list1.length; i++){
        for(let j=0; j<list1[i].length; j++){
            if(frequency[list1[i][j]]===undefined){
                frequency[list1[i][j]] = 1;
            } else {
                frequency[list1[i][j]]++;
            }
        }
    }
    return frequency;
}
