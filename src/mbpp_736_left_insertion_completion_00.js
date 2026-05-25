//Write a function to locate the left insertion point for a specified value in sorted order. https://www.w3resource.com/jsthon-exercises/data-structures-and-algorithms/jsthon-data-structure-exercise-24.php
function left_insertion(a, x){
  // a is the array
    var i = 0;
    while (i < a.length && a[i] < x) {  // i is the index of the element
        i++;
    }
    if (i == a.length) {  // if the array is empty
        return -1;
    }
    a.splice(i, 0, x);  // insert the element at the correct position
    return i;
} // end function left_insertion
