//Write a function to check whether an array contains the given subarray or not.
function is_sublist(l, s){
 
    // Check if the length of the subarray is equal to the length of the main array
    if (l.length != s.length) return false;
    // Check if the subarray is present in the main array
    for (var i = 0; i < l.length; i++) {
        if (l[i] == s[i]) return true;
    }
    return false;
}
