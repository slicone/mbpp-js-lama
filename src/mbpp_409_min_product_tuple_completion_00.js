//Write a function to find the minimum product from the pairs of arrays within a given array.
function min_product_tuple(list1){
 
    let min_product = Infinity;
    for (let i = 0; i < list1.length; i++) {
        for (let j = i + 1; j < list1.length; j++) {
            let product = list1[i] * list1[j];
            if (product < min_product) {
                min_product = product;
            }
        }
    }
    return min_product;
}
