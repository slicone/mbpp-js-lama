//Write a jsthon function to check whether the given array contains consecutive numbers or not.
function check_Consecutive(l){
 
    if (l.length == 0) return false;
    for (let i = 0; i < l.length - 1; i++) {
        if (l[i + 1] - l[i] != 1) return false;
    }
    return true;
}
