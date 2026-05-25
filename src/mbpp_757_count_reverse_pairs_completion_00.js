//Write a function to count the pairs of reverse strings in the given string array. https://www.geeksforgeeks.org/jsthon-program-to-count-the-pairs-of-reverse-strings/
function count_reverse_pairs(test_list){
 
    let count = 0; 
    for (let i = 0; i < test_list.length; i++) { 
        let str = test_list[i]; 
        let rev = reverse(str); 
        if (test_list.indexOf(rev) != -1) { 
            count++; 
        } 
    } 
    return count; 
}
