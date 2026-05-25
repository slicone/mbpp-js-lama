//Write a function to divide two arrays element wise.
function div_list(nums1, nums2){
 
    // Check if nums2 is larger than nums1
    if(nums2.length > nums1.length){
        // If true, swap the arrays
        var temp = nums1;
        nums1 = nums2;
        nums2 = temp;
    }
    // Iterate through the arrays
    for(var i = 0; i < nums1.length; i++){
        // For each element, divide it by the corresponding element in nums2
        nums1[i] /= nums2[i];
    }
    return nums1;
}
