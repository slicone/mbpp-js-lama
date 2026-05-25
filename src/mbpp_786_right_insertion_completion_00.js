//Write a function to locate the right insertion point for a specified value in sorted order.
function right_insertion(a, x){
 
    let l = 0, r = a.length - 1;
    while (l <= r) {
        let m = Math.floor((l + r) / 2);
        if (a[m] < x) {
            l = m + 1;
        } else {
            r = m - 1;
        }
    }
    return l;
}
