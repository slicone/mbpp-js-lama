//Write a function to move all the numbers to the end of the given string.
function move_num(test_str){
 
    var str = test_str.split(' ');
    var num = 0;
    for(var i=0;i<str.length;i++){
        if(parseInt(str[i])>num){
            num = parseInt(str[i]);
            var temp = str[i];
            str[i] = str[num];
            str[num] = temp;
        }
    }
    return str.join(' ');
}
