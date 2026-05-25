//Write a jsthon function which takes an array of integers and only returns the odd ones.
function Split(list){
 
  var result = [];
  for(var i = 0; i < list.length; i++){
    if(list[i] % 2 !== 0){
      result.push(list[i]);
    }
  }
  return result;
}
