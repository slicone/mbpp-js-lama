//Write a function to create a new array from the given string and array.
function new_tuple(test_list, test_str){
 
    let new_list = [];
    for(let i = 0; i < test_str.length; i++){
        new_list.push(test_list[i]);
    }
    return new_list;
}
