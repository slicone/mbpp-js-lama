//Write a function to find k number of smallest pairs which consist of one element from the first array and one element from the second array.
function k_smallest_pairs(nums1, nums2, k){
 
    // Create a hash map to store the frequency of elements in nums1
    let map1 = new Map();
    for(let num of nums1) {
        map1.set(num, (map1.get(num) || 0) + 1);
    }
    // Create a hash map to store the frequency of elements in nums2
    let map2 = new Map();
    for(let num of nums2) {
        map2.set(num, (map2.get(num) || 0) + 1);
    }
    // Initialize the result array
    let result = [];
    // Loop through the first array
    for(let num of nums1) {
        // For each element in the first array, find the number of elements in the second array that are greater than or equal to the current element
        let count = 0;
        for(let [key, value] of map2) {
            if(key >= num) {
                count += Math.min(value, map2.get(key));
            }
        }
        // Add the pair to the result array
        result.push([num, count]);
    }
    // Sort the result array based on the count of elements in the second array
    result.sort((a, b) => a[1] - b[1]);
    // Return the k smallest pairs
    return result.slice(0, k).map(pair => pair[0] + pair[1]);
}
