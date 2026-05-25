//Write a function to calculate the geometric sum of n-1. https://www.w3resource.com/jsthon-exercises/data-structures-and-algorithms/jsthon-recursion-exercise-9.php
function geometric_sum(n){
 
    if (n == 1) return 1;
    else return n * geometric_sum(n-1);
}
