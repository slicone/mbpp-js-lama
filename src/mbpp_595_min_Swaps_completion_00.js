//Write a jsthon function to count minimum number of swaps required to convert one binary number represented as a string to another.
function min_Swaps(str1, str2){
 
    let n = str1.length;
    let arr = new Array(n).fill(0);
    for (let i = 0; i < n; i++) {
        arr[i] = str1[i] - '0';
    }
    let count = 0;
    for (let i = 0; i < n; i++) {
        if (arr[i] != str2[i]) {
            count++;
        }
    }
    let swaps = 0;
    for (let i = 0; i < n; i++) {
        if (arr[i] != str2[i]) {
            let j = i;
            while (arr[j] != str2[i]) {
                swaps++;
                j = (j + 1) % n;
            }
        }
    }
    return count + swaps;
}
