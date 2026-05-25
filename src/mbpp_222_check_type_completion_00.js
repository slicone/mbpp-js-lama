//Write a function to check if all the elements in array have same data type or not.
function check_type(test_tuple){
 
    let arr = test_tuple;
    let data_type = arr[0].type;
    for(let i=1;i<arr.length;i++){
        if(arr[i].type!=data_type){
            return false;
        }
    }
    return true;
}
