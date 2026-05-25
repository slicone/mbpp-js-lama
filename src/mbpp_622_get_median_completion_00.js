//Write a function to find the median of two sorted arrays of same size.
function get_median(arr1, arr2, n){
 
    let m = new Map();
    for (let i = 0; i < n; i++) {
        m.set(arr1[i], 1);
        m.set(arr2[i], 1);
    }
    let keys = Array.from(m.keys());
    let k = keys.length;
    let i = 0;
    let j = k - 1;
    let ans = 0;
    while (i <= j) {
        if (k % 2 == 0) {
            ans = (keys[i] + keys[j]) / 2;
            i++;
            j--;
        } else {
            if (keys[i] > keys[j]) {
                ans = keys[i];
                i++;
            } else {
                ans = keys[j];
                j--;
            }
        }
    }
    return ans;
}
