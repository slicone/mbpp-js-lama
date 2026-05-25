//Write a function to find the intersection of two arrays.
function intersection_array(array_nums1, array_nums2){
 
    // Initialize an empty array to store the intersection.
    let intersection = [];
    // Loop through each element in the first array.
    for(let i = 0; i < array_nums1.length; i++){
        // Check if the current element exists in the second array.
        if(array_nums2.includes(array_nums1[i])){
            // If it does, add it to the intersection array.
            intersection.push(array_nums1[i]);
        }
    }
    // Return the intersection array.
    return intersection;
}
