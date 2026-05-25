//Write a function to find the n most expensive items in a given dataset.
function expensive_items(items, n){
 
    // Sort the items by their price in descending order
    items.sort((a, b) => b.price - a.price);
    // Return the n most expensive items
    return items.slice(0, n);
}
