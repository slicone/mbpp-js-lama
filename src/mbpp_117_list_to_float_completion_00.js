//Write a function to convert all possible convertible elements in an array of arrays to floats.
function list_to_float(test_list){
 
    let result = [];
    for(let i=0; i<test_list.length; i++){
        for(let j=0; j<test_list[i].length; j++){
            if(test_list[i][j] instanceof Array){
                result.push(list_to_float(test_list[i][j]));
            } else if(test_list[i][j] instanceof Number){
                result.push(parseFloat(test_list[i][j]));
            } else if(test_list[i][j] instanceof String){
                result.push(parseFloat(test_list[i][j]));
            } else {
                result.push(test_list[i][j]);
            }
        }
    }
    return result;
}
