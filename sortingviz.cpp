#include <iostream>
#include <limits>
#include <time.h>
#include <string>
#include <cstring>
using namespace std;

const int arrSize = 130;

int arr[arrSize];
int Barr[arrSize];

bool complete = false;

void loadArr()
{
    memcpy(arr, Barr, sizeof(int) * arrSize);
}

void randomizeAndSaveArray()
{
    unsigned int seed = (unsigned)time(NULL);
    srand(seed);
    for (int i = 0; i < arrSize; i++)
    {
        int random = rand() % (1000); // Reduced height for console output
        Barr[i] = random;
    }
}

void selectionSort()
{
    int minIndex;
    for (int i = 0; i < arrSize - 1; i++)
    {
        minIndex = i;
        for (int j = i + 1; j < arrSize; j++)
        {
            if (arr[j] < arr[minIndex])
            {
                minIndex = j;
            }
        }
        int temp = arr[i];
        arr[i] = arr[minIndex];
        arr[minIndex] = temp;
    }
}

void insertionSort()
{
    for (int i = 1; i < arrSize; i++)
    {
        int j = i - 1;
        int temp = arr[i];
        while (j >= 0 && arr[j] > temp)
        {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = temp;
    }
}

void bubbleSort()
{
    for (int i = 0; i < arrSize - 1; i++)
    {
        for (int j = 0; j < arrSize - 1 - i; j++)
        {
            if (arr[j + 1] < arr[j])
            {
                int temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }
    }
}

void merge2SortedArrays(int a[], int si, int ei)
{
    int size_output = (ei - si) + 1;
    int* output = new int[size_output];

    int mid = (si + ei) / 2;
    int i = si, j = mid + 1, k = 0;
    while (i <= mid && j <= ei)
    {
        if (a[i] <= a[j])
        {
            output[k] = a[i];
            i++;
            k++;
        }
        else
        {
            output[k] = a[j];
            j++;
            k++;
        }
    }
    while (i <= mid)
    {
        output[k] = a[i];
        i++;
        k++;
    }
    while (j <= ei)
    {
        output[k] = a[j];
        j++;
        k++;
    }
    int x = 0;
    for (int l = si; l <= ei; l++)
    {
        a[l] = output[x];
        x++;
    }
    delete[] output;
}

void mergeSort(int a[], int si, int ei)
{
    if (si >= ei)
    {
        return;
    }
    int mid = (si + ei) / 2;

    mergeSort(a, si, mid);
    mergeSort(a, mid + 1, ei);

    merge2SortedArrays(a, si, ei);
}

int partition_array(int a[], int si, int ei)
{
    int count_small = 0;

    for (int i = (si + 1); i <= ei; i++)
    {
        if (a[i] <= a[si])
        {
            count_small++;
        }
    }
    int c = si + count_small;
    int temp = a[c];
    a[c] = a[si];
    a[si] = temp;

    int i = si, j = ei;

    while (i < c && j > c)
    {
        if (a[i] <= a[c])
        {
            i++;
        }
        else if (a[j] > a[c])
        {
            j--;
        }
        else
        {
            int temp_1 = a[j];
            a[j] = a[i];
            a[i] = temp_1;

            i++;
            j--;
        }
    }
    return c;
}

void quickSort(int a[], int si, int ei)
{
    if (si >= ei)
    {
        return;
    }

    int c = partition_array(a, si, ei);
    quickSort(a, si, c - 1);
    quickSort(a, c + 1, ei);
}

void inplaceHeapSort(int* input, int n)
{
    for (int i = 1; i < n; i++)
    {
        int childIndex = i;
        int parentIndex = (childIndex - 1) / 2;

        while (childIndex > 0)
        {
            if (input[childIndex] > input[parentIndex])
            {
                int temp = input[parentIndex];
                input[parentIndex] = input[childIndex];
                input[childIndex] = temp;
            }
            else
            {
                break;
            }

            childIndex = parentIndex;
            parentIndex = (childIndex - 1) / 2;
        }
    }

    for (int heapLast = n - 1; heapLast >= 0; heapLast--)
    {
        int temp = input[0];
        input[0] = input[heapLast];
        input[heapLast] = temp;

        int parentIndex = 0;
        int leftChildIndex = 2 * parentIndex + 1;
        int rightChildIndex = 2 * parentIndex + 2;

        while (leftChildIndex < heapLast)
        {
            int maxIndex = parentIndex;

            if (input[leftChildIndex] > input[maxIndex])
            {
                maxIndex = leftChildIndex;
            }
            if (rightChildIndex < heapLast && input[rightChildIndex] > input[maxIndex])
            {
                maxIndex = rightChildIndex;
            }
            if (maxIndex == parentIndex)
            {
                break;
            }

            int temp = input[parentIndex];
            input[parentIndex] = input[maxIndex];
            input[maxIndex] = temp;

            parentIndex = maxIndex;
            leftChildIndex = 2 * parentIndex + 1;
            rightChildIndex = 2 * parentIndex + 2;
        }
    }
}

void execute()
{
    randomizeAndSaveArray();
    loadArr();

    char choice;
    bool quit = false;
    while (!quit)
    {
        cout << "\nAvailable Controls inside Sorting Visualizer:-\n"
             << "    Press 0 to Generate a new random list.\n"
             << "    Press 1 to start Selection Sort Algorithm.\n"
             << "    Press 2 to start Insertion Sort Algorithm.\n"
             << "    Press 3 to start Bubble Sort Algorithm.\n"
             << "    Press 4 to start Merge Sort Algorithm.\n"
             << "    Press 5 to start Quick Sort Algorithm.\n"
             << "    Press 6 to start Heap Sort Algorithm.\n"
             << "    Press q to exit.\n";

        cin >> choice;
        switch (choice)
        {
        case 'q':
            quit = true;
            cout << "\nEXITING PROGRAM.\n";
            break;
        case '0':
            randomizeAndSaveArray();
            loadArr();
            cout << "\nNEW RANDOM LIST GENERATED.\n";
            break;
        case '1':
            loadArr();
            cout << "\nSELECTION SORT STARTED.\n";
            selectionSort();
            cout << "\nSELECTION SORT COMPLETE.\n";
            break;
        case '2':
            loadArr();
            cout << "\nINSERTION SORT STARTED.\n";
            insertionSort();
            cout << "\nINSERTION SORT COMPLETE.\n";
            break;
        case '3':
            loadArr();
            cout << "\nBUBBLE SORT STARTED.\n";
            bubbleSort();
            cout << "\nBUBBLE SORT COMPLETE.\n";
            break;
        case '4':
            loadArr();
            cout << "\nMERGE SORT STARTED.\n";
            mergeSort(arr, 0, arrSize - 1);
            cout << "\nMERGE SORT COMPLETE.\n";
            break;
        case '5':
            loadArr();
            cout << "\nQUICK SORT STARTED.\n";
            quickSort(arr, 0, arrSize - 1);
            cout << "\nQUICK SORT COMPLETE.\n";
            break;
        case '6':
            loadArr();
            cout << "\nHEAP SORT STARTED.\n";
            inplaceHeapSort(arr, arrSize);
            cout << "\nHEAP SORT COMPLETE.\n";
            break;
        default:
            cout << "\nInvalid choice. Please try again.\n";
        }
    }
}

int main()
{
    cout << "==============================Sorting Visualizer==============================\n\n"
         << "This program visualizes different sorting algorithms in the console. The algorithms covered are Selection Sort, Insertion Sort, Bubble Sort, Merge Sort, Quick Sort, and Heap Sort.\n"
         << "The array size is fixed to 130 elements.\n\n"
         << "Press Enter to start...\n";

    cin.ignore();
    execute();

    return 0;
}
