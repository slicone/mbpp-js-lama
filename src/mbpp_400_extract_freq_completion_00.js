//Write a function to extract the number of unique arrays in the given array.
function extract_freq(test_list){
 
    let freq = new Map();
    for(let i = 0; i < test_list.length; i++){
        let arr = test_list[i];
        if (freq.has(arr)) {
            freq.set(arr, freq.get(arr) + 1);
        } else {
            freq.set(arr, 1);
        }
    }
    return freq;
}
