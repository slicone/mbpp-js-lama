//Write a function to sort an array of arrays using the second value of each array.
function subject_marks(subjectmarks){
 
    return subjectmarks.sort((a,b) => b[1] - a[1]);
}
