//Write a function to sort the given array.
function heap_sort(iterable){
 
    // Convert the array into a heap
    const heap = new Heap(iterable);
    // Call the heapify_down function to build the heap
    heap.heapify_down(heap.heap);
    // Call the heapify_up function to heapify the array
    heap.heapify_up(heap.heap);
    // Return the sorted array
    return heap.heap;
}
