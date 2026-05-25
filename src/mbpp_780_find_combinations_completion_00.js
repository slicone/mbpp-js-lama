//Write a function to find the combinations of sums with arrays in the given array array. https://www.geeksforgeeks.org/jsthon-combinations-of-sum-with-arrays-in-array-array/
function find_combinations(test_list){
 
    let n = test_list.length;
    let sum = 0;
    let result = [];
    function backtrack(start, current_sum, current_combination) {
        if (current_sum == sum) {
            result.push([...current_combination]);
            return;
        }
        if (current_sum > sum) return;
        for (let i = start; i < n; i++) {
            current_sum += test_list[i];
            current_combination.push(test_list[i]);
            backtrack(i + 1, current_sum, current_combination);
            current_sum -= test_list[i];
            current_combination.pop();
        }
    }
    backtrack(0, 0, []);
    return result;
}
