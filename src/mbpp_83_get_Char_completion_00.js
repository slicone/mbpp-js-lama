//Write a jsthon function to find the character made by adding the ASCII value of all the characters of the given string modulo 26.
function get_Char(strr){
 
    let ascii = 0;
    for(let i=0;i<strr.length;i++){
        ascii = ascii + strr.charCodeAt(i);
    }
    ascii = ascii % 26;
    return ascii;
}
