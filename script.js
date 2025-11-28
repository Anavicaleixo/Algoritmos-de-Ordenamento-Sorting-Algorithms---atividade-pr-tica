const numberInput = document.getElementById('numberInput');
const randomBtn = document.getElementById('randomBtn');
const bubbleSortBtn = document.getElementById('bubbleSortBtn');
const selectionSortBtn = document.getElementById('selectionSortBtn');
const insertionSortBtn = document.getElementById('insertionSortBtn');
const mergeSortBtn = document.getElementById('mergeSortBtn');
const originalList = document.getElementById('originalList');
const sortedList = document.getElementById('sortedList');


document.addEventListener('DOMContentLoaded', () => {
    updateOriginalList();
});


numberInput.addEventListener('input', updateOriginalList);


randomBtn.addEventListener('click', generateRandomSequence);


function generateRandomSequence() {
    const length = Math.floor(Math.random() * 10) + 5;
    const numbers = [];
    
    for (let i = 0; i < length; i++) {
        numbers.push(Math.floor(Math.random() * 100) + 1);
    }
    
    numberInput.value = numbers.join(',');
    updateOriginalList();
}

function updateOriginalList() {
    const input = numberInput.value;
    originalList.textContent = input || 'Nenhuma sequência fornecida';
    sortedList.textContent = 'Clique em um algoritmo para ordenar';
}


function parseInput(input) {
    return input.split(',').map(item => {
        const num = parseInt(item.trim());
        return isNaN(num) ? null : num;
    }).filter(item => item !== null);
}


function bubbleSort(arr) {
    const sortedArray = [...arr];
    const n = sortedArray.length;
    let steps = 0;
    
    for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - i - 1; j++) {
            steps++;
            if (sortedArray[j] > sortedArray[j + 1]) {
               
                [sortedArray[j], sortedArray[j + 1]] = [sortedArray[j + 1], sortedArray[j]];
            }
        }
    }
    
    console.log(`Bubble Sort executado em ${steps} passos`);
    return sortedArray;
}


function selectionSort(arr) {
    const sortedArray = [...arr];
    const n = sortedArray.length;
    let steps = 0;
    
    for (let i = 0; i < n - 1; i++) {
        let minIndex = i;
        
        for (let j = i + 1; j < n; j++) {
            steps++;
            if (sortedArray[j] < sortedArray[minIndex]) {
                minIndex = j;
            }
        }
        
        if (minIndex !== i) {
           
            [sortedArray[i], sortedArray[minIndex]] = [sortedArray[minIndex], sortedArray[i]];
        }
    }
    
    console.log(`Selection Sort executado em ${steps} passos`);
    return sortedArray;
}


function insertionSort(arr) {
    const sortedArray = [...arr];
    const n = sortedArray.length;
    let steps = 0;
    
    for (let i = 1; i < n; i++) {
        const key = sortedArray[i];
        let j = i - 1;
        
        while (j >= 0 && sortedArray[j] > key) {
            steps++;
            sortedArray[j + 1] = sortedArray[j];
            j--;
        }
        
        sortedArray[j + 1] = key;
    }
    
    console.log(`Insertion Sort executado em ${steps} passos`);
    return sortedArray;
}


function mergeSort(arr) {
    let steps = 0;
    
    function mergeSortHelper(arr) {
        if (arr.length <= 1) {
            return arr;
        }
        
        const mid = Math.floor(arr.length / 2);
        const left = arr.slice(0, mid);
        const right = arr.slice(mid);
        
        return merge(mergeSortHelper(left), mergeSortHelper(right));
    }
    
    function merge(left, right) {
        const result = [];
        let leftIndex = 0;
        let rightIndex = 0;
        
        while (leftIndex < left.length && rightIndex < right.length) {
            steps++;
            if (left[leftIndex] < right[rightIndex]) {
                result.push(left[leftIndex]);
                leftIndex++;
            } else {
                result.push(right[rightIndex]);
                rightIndex++;
            }
        }
        
        return result.concat(left.slice(leftIndex)).concat(right.slice(rightIndex));
    }
    
    const result = mergeSortHelper(arr);
    console.log(`Merge Sort executado em ${steps} passos`);
    return result;
}


function executeSort(algorithm) {
    const input = numberInput.value;
    
    if (!input.trim()) {
        alert('Por favor, digite uma sequência de números.');
        return;
    }
    
    const numbers = parseInput(input);
    
    if (numbers.length === 0) {
        alert('Por favor, digite números válidos separados por vírgula.');
        return;
    }
    

    let sortedArray;
    const startTime = performance.now();
    
    switch (algorithm) {
        case 'bubble':
            sortedArray = bubbleSort(numbers);
            break;
        case 'selection':
            sortedArray = selectionSort(numbers);
            break;
        case 'insertion':
            sortedArray = insertionSort(numbers);
            break;
        case 'merge':
            sortedArray = mergeSort(numbers);
            break;
        default:
            return;
    }
    
    const endTime = performance.now();
    const timeTaken = (endTime - startTime).toFixed(2);
    

    sortedList.textContent = `${sortedArray.join(', ')} (${timeTaken}ms)`;
}


bubbleSortBtn.addEventListener('click', () => executeSort('bubble'));
selectionSortBtn.addEventListener('click', () => executeSort('selection'));
insertionSortBtn.addEventListener('click', () => executeSort('insertion'));
mergeSortBtn.addEventListener('click', () => executeSort('merge'));