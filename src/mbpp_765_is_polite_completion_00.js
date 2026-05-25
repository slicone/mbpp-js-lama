//Write a function to find nth polite number. geeksforgeeks.org/n-th-polite-number/
function is_polite(n){
 
    let count = 1;
    while(true){
        if(count % 2 == 0 && count <= n){
            return count;
        }
        count++;
    }
}
