# 🔄 Sorting Algorithm Visualizer

A beautiful, interactive web-based visualization tool for understanding different sorting algorithms. Watch algorithms sort data in real-time with smooth animations and detailed performance metrics.

## 🎨 Features

### Visual Elements
- **Animated bars** that represent array elements with smooth transitions
- **Color-coded states**: 
  - 🟠 Orange = comparing elements
  - 🩷 Pink = swapping elements  
  - 🟢 Green = sorted elements
  - 🟣 Purple = pivot element (Quick Sort)
- **Responsive design** that works on desktop and mobile
- **Modern glassmorphism UI** with gradients and blur effects

### Interactive Controls
- **Array size slider** (10-200 elements)
- **Animation speed control** (1-100ms delay)
- **Generate new random array** button
- **Individual algorithm buttons** for each sorting method
- **Run all algorithms** for performance comparison
- **Stop button** to halt sorting mid-process

### Real-time Statistics
- **Comparisons counter** - tracks element comparisons
- **Swaps counter** - tracks element swaps
- **Elapsed time** - shows sorting duration
- **Algorithm complexity info** - displays time & space complexity

### Performance Analysis
- **Side-by-side comparison** of all algorithms
- **Results table** showing time, comparisons, and swaps
- **Fastest/slowest highlighting** for easy identification

## 🚀 How to Run

1. **Open `index.html`** in any modern web browser
2. **Adjust settings** using the sliders
3. **Click any algorithm** to watch it sort
4. **Use "Run All"** to compare performance

## 🎯 Algorithms Included

| Algorithm | Time Complexity | Space Complexity | Best For |
|-----------|----------------|------------------|----------|
| **Bubble Sort** | O(n²) | O(1) | Educational purposes |
| **Selection Sort** | O(n²) | O(1) | Small datasets |
| **Insertion Sort** | O(n²) | O(1) | Nearly sorted data |
| **Merge Sort** | O(n log n) | O(n) | Stable sorting |
| **Quick Sort** | O(n log n) avg | O(log n) | General purpose |
| **Heap Sort** | O(n log n) | O(1) | Memory constrained |

## 💡 Key Advantages Over Console Version

- ✅ **Visual feedback** - see exactly what's happening
- ✅ **Interactive controls** - adjust speed and size in real-time
- ✅ **Performance comparison** - easily see which algorithms are faster
- ✅ **Better user experience** - no need to recompile or restart
- ✅ **Educational value** - perfect for learning how algorithms work

## 🔍 What to Watch For

### Performance Differences
- **Small arrays (20-50)** - algorithms will seem similar in speed
- **Larger arrays (100-200)** - you'll see huge performance differences!
- **O(n²) algorithms** (Bubble, Selection) become dramatically slower
- **O(n log n) algorithms** (Merge, Quick, Heap) maintain efficiency

### Visual Patterns
- **Bubble Sort**: Elements "bubble" to their correct positions
- **Selection Sort**: Finds minimum/maximum and places it
- **Insertion Sort**: Builds sorted portion one element at a time
- **Merge Sort**: Divides array and merges sorted subarrays
- **Quick Sort**: Partitions around pivot elements
- **Heap Sort**: Builds heap structure then extracts elements

## 🎮 Quick Start Guide

1. **Adjust array size** with the slider (try 50-100 for good visualization)
2. **Set animation speed** (lower = faster, higher = slower)
3. **Click "Generate New Array"** to create random data
4. **Choose any algorithm** to watch it sort step by step
5. **Try "Run All Algorithms"** to see performance comparison

## 📁 Project Structure

```
sorting-visualizer/
├── index.html          # Main HTML structure
├── styles.css          # CSS styling and animations
├── script.js           # JavaScript sorting algorithms and UI logic
├── sortingvis.cpp      # Original C++ console version
└── README.md           # This documentation
```

## 🛠️ Technical Details

### Technologies Used
- **HTML5** - Structure and layout
- **CSS3** - Styling, animations, and responsive design
- **Vanilla JavaScript** - Sorting algorithms and DOM manipulation
- **CSS Grid & Flexbox** - Modern layout techniques

### Browser Compatibility
- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 12+
- ✅ Edge 79+

## 🎓 Educational Use

This visualizer is perfect for:
- **Computer Science students** learning sorting algorithms
- **Teachers** demonstrating algorithm concepts
- **Developers** understanding algorithm performance
- **Interview preparation** for coding questions

## 🚀 Future Enhancements

Potential improvements:
- [ ] Add more sorting algorithms (Radix, Counting, Bucket)
- [ ] Sound effects for comparisons and swaps
- [ ] Step-by-step mode with manual controls
- [ ] Algorithm pseudocode display
- [ ] Export performance results
- [ ] Custom array input
- [ ] Different data patterns (sorted, reverse, nearly sorted)

## 📊 Performance Insights

The visualizer clearly demonstrates:
- **Why O(n log n) algorithms are preferred** for large datasets
- **How algorithm choice affects performance** dramatically
- **The trade-offs between time and space complexity**
- **Visual patterns that make algorithms memorable**

---

**Enjoy exploring the fascinating world of sorting algorithms!** 🎉

*Built with ❤️ for education and understanding*