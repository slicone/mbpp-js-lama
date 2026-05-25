//Write a function to flatten an array and sum all of its elements.
function recursive_list_sum(data_list){
 
    let sum = 0;
    for (let i = 0; i < data_list.length; i++) {
        if (Array.isArray(data_list[i])) {
            sum += recursive_list_sum(data_list[i]);
        } else {
            sum += data_list[i];
        }
    }
    return sum;
}
