//Write a jsthon function to reverse only the vowels of a given string (where y is not a vowel).
function reverse_vowels(str1){
 
    let str2 = str1.split('');
    let left = 0;
    let right = str2.length - 1;
    while (left < right) {
        if (!isVowel(str2[left])) {
            left++;
        } else if (!isVowel(str2[right])) {
            right--;
        } else {
            let temp = str2[left];
            str2[left] = str2[right];
            str2[right] = temp;
            left++;
            right--;
        }
    }
    return str2.join('');
}
