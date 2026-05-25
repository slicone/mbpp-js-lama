//Write a function to find arrays which have all elements divisible by k from the given array of arrays.
function find_tuples(test_list, K){
 
    let result = [];
    for(let i=0; i<test_list.length; i++){
        let arr = test_list[i];
        let set = new Set(arr);
        if(set.size === 0){
            continue;
        }
        let divisible = true;
        for(let j=0; j<set.size; j++){
            if(set.get(j) % K !== 0){
                divisible = false;
                break;
            }
        }
        if(divisible){
            result.push(arr);
        }
    }
    return result;
}
