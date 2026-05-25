//Write a jsthon function to find the length of the smallest array in an array of arrays.
function Find_Min_Length(lst){
 
    if(lst.length==0){ 
        return 0; 
    }else{ 
        return Math.min(...lst.map((x)=>x.length)); 
    }
}