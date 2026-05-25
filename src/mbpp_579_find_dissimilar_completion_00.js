//Write a function to find the dissimilar elements in the given two arrays.
function find_dissimilar(test_tup1, test_tup2){
 
    // Convert the tuples to sets
    let set1 = new Set(test_tup1);
    let set2 = new Set(test_tup2);
    // Find the difference between the two sets
    let diff = new Set([...set1].filter(x => !set2.has(x)));
    // Return the difference as an array
    return Array.from(diff);
}
