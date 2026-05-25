//Write a function that takes as input an array of numbers (t_1,...,t_{N+1}) and returns an array of length N where the i-th element of the array is equal to t_i * t_{i+1}.
function multiply_elements(test_tup){
var result = new Array(test_tup.length);for(var i = 0; i < test_tup.length; i++){result[i] = test_tup[i] * test_tup[i + 1];}}; // This function is not defined anywhere in the code