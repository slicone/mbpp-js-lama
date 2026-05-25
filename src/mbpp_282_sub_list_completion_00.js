//Write a function to subtract two arrays element-wise.
function sub_list(nums1, nums2){
 
    return nums1.map((val, index) => val - nums2[index]); 
}
