//Write a function to remove leading zeroes from an ip address.
function removezero_ip(ip){
 
    var str = ip;
    var arr = str.split(".");
    var newarr = [];
    for(var i=0;i<arr.length;i++){
        if(arr[i] == "0"){
            newarr.push(0);
        }else{
            newarr.push(arr[i]);
        }
    }
    return newarr.join(".");
}
