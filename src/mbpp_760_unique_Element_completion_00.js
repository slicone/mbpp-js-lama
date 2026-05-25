//Write a jsthon function to check whether an array of numbers contains only one distinct element or not.
function unique_Element(arr){
 
    return new Set(arr).size === 1;
}
