//Write a function to find the n largest integers from a given array of numbers, returned in descending order.
function heap_queue_largest(nums, n){
 
    // Create a min heap
    let heap = nums.slice();
    heapify(heap, 0, heap.length - 1);
    // Find the n largest integers
    for (let i = 0; i < n; i++) {
        // Remove the smallest integer from the heap
        let smallest = heap[0];
        heap[0] = heap[heap.length - 1];
        heap.pop();
        // Add the smallest integer back to the heap
        heap.push(smallest);
        // Heapify the heap
        heapify(heap, 0, heap.length - 1);
    }
    return heap;
}
