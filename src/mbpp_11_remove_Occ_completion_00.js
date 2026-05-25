//Write a jsthon function to remove first and last occurrence of a given character from the string.
function remove_Occ(s, ch){
 
    var firstOcc = s.indexOf(ch);
    if (firstOcc != -1) {
        var lastOcc = s.lastIndexOf(ch);
        if (lastOcc != -1) {
            s = s.substring(0, firstOcc) + s.substring(lastOcc + 1);
        }
    }
    return s;
}
