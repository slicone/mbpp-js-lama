//Write a function to find the item with maximum frequency in a given array.
function max_occurrences(nums){
 
    // Create a hashmap to store the frequency of each number
    let frequency = {};
    for(let num of nums){
        if(frequency[num]) frequency[num]++;
        else frequency[num] = 1;
    }
    // Find the maximum frequency
    let max = 0;
    for(let num in frequency){
        if(frequency[num] > max) max = frequency[num];
    }
    return max;
}
