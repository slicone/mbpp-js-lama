//Write a function to count number items that are identical in the same position of three given arrays.
function count_samepair(list1, list2, list3){
 
    let count = 0;
    for(let i=0; i<list1.length; i++){
        for(let j=0; j<list2.length; j++){
            for(let k=0; k<list3.length; k++){
                if(list1[i] === list2[j] && list2[j] === list3[k]){
                    count++;
                }
            }
        }
    }
    return count;
}