//The input is defined as two arrays of the same length. Write a function to count indices where the arrays have the same values.
function count_same_pair(nums1, nums2){
 
    let count = 0;
    for(let i = 0; i < nums1.length; i++){
        if(nums1[i] === nums2[i]){
            count++;
        }
    }
    return count;
}
