//Write a function to find the union of the elements of two given arrays and output them in sorted order.
function union_elements(test_tup1, test_tup2){
 
    let set1 = new Set(test_tup1);
    let set2 = new Set(test_tup2);
    let union_set = new Set([...set1, ...set2]);
    return Array.from(union_set).sort();
}
