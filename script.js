class SortingVisualizer {
    constructor() {
        this.array = [];
        this.arraySize = 50;
        this.animationSpeed = 50;
        this.isRunning = false;
        this.comparisons = 0;
        this.swaps = 0;
        this.startTime = 0;
        
        this.initializeElements();
        this.setupEventListeners();
        this.generateArray();
    }

    initializeElements() {
        this.arrayContainer = document.getElementById('arrayContainer');
        this.arraySizeSlider = document.getElementById('arraySize');
        this.arraySizeValue = document.getElementById('arraySizeValue');
        this.speedSlider = document.getElementById('speed');
        this.speedValue = document.getElementById('speedValue');
        this.currentAlgorithmEl = document.getElementById('currentAlgorithm');
        this.timeComplexityEl = document.getElementById('timeComplexity');
        this.spaceComplexityEl = document.getElementById('spaceComplexity');
        this.comparisonsEl = document.getElementById('comparisons');
        this.swapsEl = document.getElementById('swaps');
        this.timeElapsedEl = document.getElementById('timeElapsed');
        this.performanceResults = document.getElementById('performanceResults');
        this.resultsTable = document.getElementById('resultsTable');
    }

    setupEventListeners() {
        // Array size slider
        this.arraySizeSlider.addEventListener('input', (e) => {
            this.arraySize = parseInt(e.target.value);
            this.arraySizeValue.textContent = this.arraySize;
            if (!this.isRunning) {
                this.generateArray();
            }
        });

        // Speed slider
        this.speedSlider.addEventListener('input', (e) => {
            this.animationSpeed = 101 - parseInt(e.target.value);
            this.speedValue.textContent = this.animationSpeed + 'ms';
        });

        // Generate array button
        document.getElementById('generateArray').addEventListener('click', () => {
            if (!this.isRunning) {
                this.generateArray();
            }
        });

        // Algorithm buttons
        document.getElementById('bubbleSort').addEventListener('click', () => this.startSort('bubble'));
        document.getElementById('selectionSort').addEventListener('click', () => this.startSort('selection'));
        document.getElementById('insertionSort').addEventListener('click', () => this.startSort('insertion'));
        document.getElementById('mergeSort').addEventListener('click', () => this.startSort('merge'));
        document.getElementById('quickSort').addEventListener('click', () => this.startSort('quick'));
        document.getElementById('heapSort').addEventListener('click', () => this.startSort('heap'));

        // Action buttons
        document.getElementById('runAll').addEventListener('click', () => this.runAllAlgorithms());
        document.getElementById('stopSort').addEventListener('click', () => this.stopSorting());
    }

    generateArray() {
        this.array = [];
        for (let i = 0; i < this.arraySize; i++) {
            this.array.push(Math.floor(Math.random() * 350) + 10);
        }
        this.renderArray();
        this.resetStats();
        this.performanceResults.style.display = 'none';
    }

    renderArray() {
        this.arrayContainer.innerHTML = '';
        const containerWidth = this.arrayContainer.clientWidth - 40;
        const barWidth = Math.max(2, Math.floor(containerWidth / this.arraySize) - 2);
        
        this.array.forEach((value, index) => {
            const bar = document.createElement('div');
            bar.className = 'array-bar';
            bar.style.height = `${value}px`;
            bar.style.width = `${barWidth}px`;
            bar.id = `bar-${index}`;
            this.arrayContainer.appendChild(bar);
        });
    }

    async startSort(algorithm) {
        if (this.isRunning) return;
        
        this.isRunning = true;
        this.resetStats();
        this.startTime = Date.now();
        this.disableButtons();
        
        const algorithmInfo = {
            bubble: {
                name: 'Bubble Sort',
                timeComplexity: 'Time: O(n²)',
                spaceComplexity: 'Space: O(1)'
            },
            selection: {
                name: 'Selection Sort',
                timeComplexity: 'Time: O(n²)',
                spaceComplexity: 'Space: O(1)'
            },
            insertion: {
                name: 'Insertion Sort',
                timeComplexity: 'Time: O(n²)',
                spaceComplexity: 'Space: O(1)'
            },
            merge: {
                name: 'Merge Sort',
                timeComplexity: 'Time: O(n log n)',
                spaceComplexity: 'Space: O(n)'
            },
            quick: {
                name: 'Quick Sort',
                timeComplexity: 'Time: O(n log n) avg, O(n²) worst',
                spaceComplexity: 'Space: O(log n)'
            },
            heap: {
                name: 'Heap Sort',
                timeComplexity: 'Time: O(n log n)',
                spaceComplexity: 'Space: O(1)'
            }
        };

        const info = algorithmInfo[algorithm];
        this.currentAlgorithmEl.textContent = info.name;
        this.timeComplexityEl.textContent = info.timeComplexity;
        this.spaceComplexityEl.textContent = info.spaceComplexity;

        try {
            switch (algorithm) {
                case 'bubble':
                    await this.bubbleSort();
                    break;
                case 'selection':
                    await this.selectionSort();
                    break;
                case 'insertion':
                    await this.insertionSort();
                    break;
                case 'merge':
                    await this.mergeSort(0, this.array.length - 1);
                    break;
                case 'quick':
                    await this.quickSort(0, this.array.length - 1);
                    break;
                case 'heap':
                    await this.heapSort();
                    break;
            }
            
            if (this.isRunning) {
                await this.markAllSorted();
            }
        } catch (error) {
            console.log('Sorting stopped');
        }
        
        this.isRunning = false;
        this.enableButtons();
    }

    async bubbleSort() {
        const n = this.array.length;
        for (let i = 0; i < n - 1; i++) {
            for (let j = 0; j < n - i - 1; j++) {
                if (!this.isRunning) throw new Error('Stopped');
                
                await this.compare(j, j + 1);
                
                if (this.array[j] > this.array[j + 1]) {
                    await this.swap(j, j + 1);
                }
            }
        }
    }

    async selectionSort() {
        const n = this.array.length;
        for (let i = 0; i < n - 1; i++) {
            let minIdx = i;
            
            for (let j = i + 1; j < n; j++) {
                if (!this.isRunning) throw new Error('Stopped');
                
                await this.compare(minIdx, j);
                
                if (this.array[j] < this.array[minIdx]) {
                    minIdx = j;
                }
            }
            
            if (minIdx !== i) {
                await this.swap(i, minIdx);
            }
        }
    }

    async insertionSort() {
        const n = this.array.length;
        for (let i = 1; i < n; i++) {
            let key = this.array[i];
            let j = i - 1;
            
            while (j >= 0) {
                if (!this.isRunning) throw new Error('Stopped');
                
                await this.compare(j, j + 1);
                
                if (this.array[j] <= key) break;
                
                this.array[j + 1] = this.array[j];
                await this.updateBar(j + 1, this.array[j + 1]);
                j--;
            }
            
            this.array[j + 1] = key;
            await this.updateBar(j + 1, key);
        }
    }

    async mergeSort(left, right) {
        if (left >= right) return;
        
        const mid = Math.floor((left + right) / 2);
        await this.mergeSort(left, mid);
        await this.mergeSort(mid + 1, right);
        await this.merge(left, mid, right);
    }

    async merge(left, mid, right) {
        const leftArr = this.array.slice(left, mid + 1);
        const rightArr = this.array.slice(mid + 1, right + 1);
        
        let i = 0, j = 0, k = left;
        
        while (i < leftArr.length && j < rightArr.length) {
            if (!this.isRunning) throw new Error('Stopped');
            
            this.comparisons++;
            this.updateStats();
            
            if (leftArr[i] <= rightArr[j]) {
                this.array[k] = leftArr[i];
                await this.updateBar(k, leftArr[i]);
                i++;
            } else {
                this.array[k] = rightArr[j];
                await this.updateBar(k, rightArr[j]);
                j++;
            }
            k++;
        }
        
        while (i < leftArr.length) {
            this.array[k] = leftArr[i];
            await this.updateBar(k, leftArr[i]);
            i++;
            k++;
        }
        
        while (j < rightArr.length) {
            this.array[k] = rightArr[j];
            await this.updateBar(k, rightArr[j]);
            j++;
            k++;
        }
    }

    async quickSort(low, high) {
        if (low < high) {
            const pi = await this.partition(low, high);
            await this.quickSort(low, pi - 1);
            await this.quickSort(pi + 1, high);
        }
    }

    async partition(low, high) {
        const pivot = this.array[high];
        this.highlightPivot(high);
        let i = low - 1;
        
        for (let j = low; j < high; j++) {
            if (!this.isRunning) throw new Error('Stopped');
            
            await this.compare(j, high);
            
            if (this.array[j] < pivot) {
                i++;
                if (i !== j) {
                    await this.swap(i, j);
                }
            }
        }
        
        await this.swap(i + 1, high);
        this.removePivotHighlight(high);
        return i + 1;
    }

    async heapSort() {
        const n = this.array.length;
        
        // Build heap
        for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
            await this.heapify(n, i);
        }
        
        // Extract elements from heap
        for (let i = n - 1; i > 0; i--) {
            await this.swap(0, i);
            await this.heapify(i, 0);
        }
    }

    async heapify(n, i) {
        let largest = i;
        let left = 2 * i + 1;
        let right = 2 * i + 2;
        
        if (left < n) {
            await this.compare(left, largest);
            if (this.array[left] > this.array[largest]) {
                largest = left;
            }
        }
        
        if (right < n) {
            await this.compare(right, largest);
            if (this.array[right] > this.array[largest]) {
                largest = right;
            }
        }
        
        if (largest !== i) {
            await this.swap(i, largest);
            await this.heapify(n, largest);
        }
    }

    async compare(i, j) {
        this.comparisons++;
        this.updateStats();
        
        const bar1 = document.getElementById(`bar-${i}`);
        const bar2 = document.getElementById(`bar-${j}`);
        
        if (bar1) bar1.classList.add('comparing');
        if (bar2) bar2.classList.add('comparing');
        
        await this.sleep(this.animationSpeed);
        
        if (bar1) bar1.classList.remove('comparing');
        if (bar2) bar2.classList.remove('comparing');
    }

    async swap(i, j) {
        this.swaps++;
        this.updateStats();
        
        const bar1 = document.getElementById(`bar-${i}`);
        const bar2 = document.getElementById(`bar-${j}`);
        
        if (bar1) bar1.classList.add('swapping');
        if (bar2) bar2.classList.add('swapping');
        
        // Swap in array
        [this.array[i], this.array[j]] = [this.array[j], this.array[i]];
        
        // Update visual heights
        if (bar1) bar1.style.height = `${this.array[i]}px`;
        if (bar2) bar2.style.height = `${this.array[j]}px`;
        
        await this.sleep(this.animationSpeed * 1.5);
        
        if (bar1) bar1.classList.remove('swapping');
        if (bar2) bar2.classList.remove('swapping');
    }

    async updateBar(index, value) {
        const bar = document.getElementById(`bar-${index}`);
        if (bar) {
            bar.style.height = `${value}px`;
            bar.classList.add('comparing');
            await this.sleep(this.animationSpeed / 2);
            bar.classList.remove('comparing');
        }
    }

    highlightPivot(index) {
        const bar = document.getElementById(`bar-${index}`);
        if (bar) bar.classList.add('pivot');
    }

    removePivotHighlight(index) {
        const bar = document.getElementById(`bar-${index}`);
        if (bar) bar.classList.remove('pivot');
    }

    async markAllSorted() {
        for (let i = 0; i < this.array.length; i++) {
            const bar = document.getElementById(`bar-${i}`);
            if (bar) {
                bar.classList.add('sorted');
                await this.sleep(10);
            }
        }
    }

    async runAllAlgorithms() {
        if (this.isRunning) return;
        
        const originalArray = [...this.array];
        const algorithms = ['bubble', 'selection', 'insertion', 'merge', 'quick', 'heap'];
        const results = [];
        
        for (const algorithm of algorithms) {
            this.array = [...originalArray];
            this.renderArray();
            
            const startTime = performance.now();
            await this.startSort(algorithm);
            const endTime = performance.now();
            
            results.push({
                name: algorithm,
                time: endTime - startTime,
                comparisons: this.comparisons,
                swaps: this.swaps
            });
            
            await this.sleep(1000); // Pause between algorithms
        }
        
        this.displayResults(results);
    }

    displayResults(results) {
        results.sort((a, b) => a.time - b.time);
        
        let html = `
            <div class="results-table">
                <div class="results-header">Algorithm</div>
                <div class="results-header">Time (ms)</div>
                <div class="results-header">Comparisons</div>
                <div class="results-header">Swaps</div>
        `;
        
        results.forEach((result, index) => {
            const className = index === 0 ? 'fastest' : (index === results.length - 1 ? 'slowest' : '');
            const algorithmNames = {
                bubble: 'Bubble Sort',
                selection: 'Selection Sort',
                insertion: 'Insertion Sort',
                merge: 'Merge Sort',
                quick: 'Quick Sort',
                heap: 'Heap Sort'
            };
            
            html += `
                <div class="results-row ${className}">${algorithmNames[result.name]}</div>
                <div class="results-row ${className}">${result.time.toFixed(2)}</div>
                <div class="results-row ${className}">${result.comparisons}</div>
                <div class="results-row ${className}">${result.swaps}</div>
            `;
        });
        
        html += '</div>';
        this.resultsTable.innerHTML = html;
        this.performanceResults.style.display = 'block';
    }

    stopSorting() {
        this.isRunning = false;
        this.enableButtons();
        this.currentAlgorithmEl.textContent = 'Sorting stopped';
        this.timeComplexityEl.textContent = '';
        this.spaceComplexityEl.textContent = '';
    }

    resetStats() {
        this.comparisons = 0;
        this.swaps = 0;
        this.startTime = Date.now();
        this.updateStats();
    }

    updateStats() {
        this.comparisonsEl.textContent = this.comparisons;
        this.swapsEl.textContent = this.swaps;
        this.timeElapsedEl.textContent = (Date.now() - this.startTime) + 'ms';
    }

    disableButtons() {
        const buttons = document.querySelectorAll('.btn-algorithm, #generateArray, #runAll');
        buttons.forEach(btn => btn.disabled = true);
    }

    enableButtons() {
        const buttons = document.querySelectorAll('.btn-algorithm, #generateArray, #runAll');
        buttons.forEach(btn => btn.disabled = false);
    }

    sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

// Initialize the visualizer when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new SortingVisualizer();
});