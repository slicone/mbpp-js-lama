//Write a jsthon function to get the difference between two arrays.
function Diff(li1, li2){
 
    let diff = [];
    for(let i=0; i<Math.max(li1.length, li2.length); i++){
        if(li1[i] != li2[i]){
            diff.push(li1[i] - li2[i]);
        }
    }
    return diff;
}
