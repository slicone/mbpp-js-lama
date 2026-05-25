//Write a function that takes in an array of arrays and returns an object mapping each unique array to the number of times it occurs in the array.
function check_occurences(test_list){
 
    let result = {};
    for (let i = 0; i < test_list.length; i++) {
        let array = test_list[i];
        if (result[array]) {
            result[array]++;
        } else {
            result[array] = 1;
        }
    }
    return result;
}
