//Write a function to extract the elementwise and arrays from the given two arrays.
function and_tuples(test_tup1, test_tup2){
 
    let result = [];
    for(let i=0; i<test_tup1.length; i++){
        if(test_tup1[i] instanceof Array){
            result.push(test_tup1[i].concat(test_tup2[i]));
        } else {
            result.push(test_tup1[i] * test_tup2[i]);
        }
    }
    return result;
}
