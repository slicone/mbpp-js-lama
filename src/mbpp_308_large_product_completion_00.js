//Write a function to find the specified number of largest products from two given arrays, selecting one factor from each array.
function large_product(nums1, nums2, N){
 // N is the number of largest products to select
    nums1 = nums1.sort((a,b) => b-a); // sort nums1 in descending order
    nums2 = nums2.sort((a,b) => b-a); // sort nums2 in descending order
    let count = 0;
    for (let i = 0; i < N; i++) {
        if (nums1[i] * nums2[i] > nums1[count] * nums2[count]) {
            count++;
        }
    }
    return count;
}
