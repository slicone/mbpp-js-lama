//Write a function to find the maximum absolute product between numbers in pairs of arrays within a given array.
function max_product_tuple(list1){
 
    let maxProduct = -Infinity;
    let minProduct = Infinity;
    for(let i = 0; i < list1.length; i++){
        for(let j = i+1; j < list1.length; j++){
            let product = list1[i] * list1[j];
            maxProduct = Math.max(maxProduct, product);
            minProduct = Math.min(minProduct, product);
        }
    }
    return [maxProduct, minProduct];
}
