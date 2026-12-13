
import { useEffect, useState } from 'react'
import './App.css'

const algorithms = [
  { name: 'Bubble Sort', category: 'Sorting', complexity: 'O(n²)', description: 'Repeatedly compares adjacent elements and swaps them if they are in the wrong order.' },
  { name: 'Selection Sort', category: 'Sorting', complexity: 'O(n²)', description: 'Finds the smallest element and places it at the beginning of the unsorted section.' },
  { name: 'Insertion Sort', category: 'Sorting', complexity: 'O(n²)', description: 'Builds a sorted array one element at a time.' },
  { name: 'Merge Sort', category: 'Sorting', complexity: 'O(n log n)', description: 'Divides an array into smaller parts and merges sorted results.' },
  { name: 'Quick Sort', category: 'Sorting', complexity: 'O(n log n)', description: 'Partitions an array around a pivot.' },
  { name: 'Linear Search', category: 'Searching', complexity: 'O(n)', description: 'Checks each element until the target is found.' },
  { name: 'Binary Search', category: 'Searching', complexity: 'O(log n)', description: 'Repeatedly halves a sorted search range.' },
]

const initialArray = [72, 35, 91, 48, 20, 63, 84, 12, 56, 43, 98, 27]

function createBubbleSortSteps(input) {
  const values = [...input]

  const frames = [{
    array: [...values],
    comparing: [],
    swapping: [],
    sorted: [],
    minimum: null,
    comparisons: 0,
    swaps: 0,
    description: 'Ready! Press Play or Next Step to begin Bubble Sort.',
  }]

  let comparisons = 0
  let swaps = 0
  const sorted = []

  for (let i = 0; i < values.length - 1; i++) {
    for (let j = 0; j < values.length - i - 1; j++) {
      comparisons++

      frames.push({
        array: [...values],
        comparing: [j, j + 1],
        swapping: [],
        sorted: [...sorted],
        minimum: null,
        comparisons,
        swaps,
        description: `Comparing ${values[j]} and ${values[j + 1]}.`,
      })

      if (values[j] > values[j + 1]) {
        const first = values[j]
        values[j] = values[j + 1]
        values[j + 1] = first
        swaps++

        frames.push({
          array: [...values],
          comparing: [j, j + 1],
          swapping: [j, j + 1],
          sorted: [...sorted],
          minimum: null,
          comparisons,
          swaps,
          description: `Swapped ${first} and ${values[j]}.`,
        })
      }
    }

    sorted.push(values.length - i - 1)

    frames.push({
      array: [...values],
      comparing: [],
      swapping: [],
      sorted: [...sorted],
      minimum: null,
      comparisons,
      swaps,
      description: `${values[values.length - i - 1]} is now in its correct position.`,
    })
  }

  sorted.push(0)

  frames.push({
    array: [...values],
    comparing: [],
    swapping: [],
    sorted: values.map((_, index) => index),
    minimum: null,
    comparisons,
    swaps,
    description: 'Sorting complete! The entire array is now sorted.',
  })

  return frames
}

function createSelectionSortSteps(input) {
  const values = [...input]

  const frames = [{
    array: [...values],
    comparing: [],
    swapping: [],
    sorted: [],
    minimum: null,
    comparisons: 0,
    swaps: 0,
    description: 'Ready! Press Play or Next Step to begin Selection Sort.',
  }]

  let comparisons = 0
  let swaps = 0

  for (let i = 0; i < values.length - 1; i++) {
    let minIndex = i

    frames.push({
      array: [...values],
      comparing: [],
      swapping: [],
      sorted: Array.from({ length: i }, (_, index) => index),
      minimum: minIndex,
      comparisons,
      swaps,
      description: `Starting a new pass. ${values[minIndex]} is the current minimum candidate.`,
    })

    for (let j = i + 1; j < values.length; j++) {
      comparisons++

      frames.push({
        array: [...values],
        comparing: [minIndex, j],
        swapping: [],
        sorted: Array.from({ length: i }, (_, index) => index),
        minimum: minIndex,
        comparisons,
        swaps,
        description: `Comparing current minimum ${values[minIndex]} with ${values[j]}.`,
      })

      if (values[j] < values[minIndex]) {
        minIndex = j

        frames.push({
          array: [...values],
          comparing: [minIndex, j],
          swapping: [],
          sorted: Array.from({ length: i }, (_, index) => index),
          minimum: minIndex,
          comparisons,
          swaps,
          description: `New minimum found: ${values[minIndex]}.`,
        })
      }
    }

    if (minIndex !== i) {
      const first = values[i]
      values[i] = values[minIndex]
      values[minIndex] = first
      swaps++

      frames.push({
        array: [...values],
        comparing: [],
        swapping: [i, minIndex],
        sorted: Array.from({ length: i }, (_, index) => index),
        minimum: i,
        comparisons,
        swaps,
        description: `Swapping ${first} with the smallest element ${values[i]}.`,
      })
    } else {
      frames.push({
        array: [...values],
        comparing: [],
        swapping: [],
        sorted: Array.from({ length: i }, (_, index) => index),
        minimum: i,
        comparisons,
        swaps,
        description: `${values[i]} is already the smallest element in this section. No swap needed.`,
      })
    }

    frames.push({
      array: [...values],
      comparing: [],
      swapping: [],
      sorted: Array.from({ length: i + 1 }, (_, index) => index),
      minimum: null,
      comparisons,
      swaps,
      description: `${values[i]} is now in its correct sorted position.`,
    })
  }

  frames.push({
    array: [...values],
    comparing: [],
    swapping: [],
    sorted: values.map((_, index) => index),
    minimum: null,
    comparisons,
    swaps,
    description: 'Sorting complete! The entire array is now sorted.',
  })

  return frames
}

function createInsertionSortSteps(input) {
  const values = [...input]

  const frames = [{
    array: [...values],
    comparing: [],
    swapping: [],
    sorted: [],
    minimum: null,
    keyIndex: null,
    comparisons: 0,
    swaps: 0,
    description: 'Ready! Press Play or Next Step to begin Insertion Sort.',
  }]

  let comparisons = 0
  let swaps = 0

  for (let i = 1; i < values.length; i++) {
    let j = i

    frames.push({
      array: [...values],
      comparing: [],
      swapping: [],
      sorted: [],
      minimum: null,
      keyIndex: j,
      comparisons,
      swaps,
      description: `Picking ${values[j]} as the key. We will find its correct position in the sorted section.`,
    })

    while (j > 0) {
      comparisons++

      frames.push({
        array: [...values],
        comparing: [j - 1, j],
        swapping: [],
        sorted: [],
        minimum: null,
        keyIndex: j,
        comparisons,
        swaps,
        description: `Comparing key ${values[j]} with ${values[j - 1]} on its left.`,
      })

      if (values[j - 1] > values[j]) {
        const leftValue = values[j - 1]
        const keyValue = values[j]

        values[j - 1] = keyValue
        values[j] = leftValue
        swaps++
        j--

        frames.push({
          array: [...values],
          comparing: [],
          swapping: [j, j + 1],
          sorted: [],
          minimum: null,
          keyIndex: j,
          comparisons,
          swaps,
          description: `${leftValue} moves one position right. The key ${keyValue} moves left.`,
        })
      } else {
        frames.push({
          array: [...values],
          comparing: [j - 1, j],
          swapping: [],
          sorted: [],
          minimum: null,
          keyIndex: j,
          comparisons,
          swaps,
          description: `${values[j]} is greater than or equal to ${values[j - 1]}. The key has found its correct position.`,
        })

        break
      }
    }

    frames.push({
      array: [...values],
      comparing: [],
      swapping: [],
      sorted: Array.from({ length: i + 1 }, (_, index) => index),
      minimum: null,
      keyIndex: null,
      comparisons,
      swaps,
      description: `${values[j]} is now in its correct position. The first ${i + 1} elements are sorted.`,
    })
  }

  frames.push({
    array: [...values],
    comparing: [],
    swapping: [],
    sorted: values.map((_, index) => index),
    minimum: null,
    keyIndex: null,
    comparisons,
    swaps,
    description: 'Sorting complete! The entire array is now sorted.',
  })

  return frames
}

function createMergeSortSteps(input) {
  const values = [...input]
  const frames = []

  let comparisons = 0
  let swaps = 0

  frames.push({
    array: [...values],
    comparing: [],
    swapping: [],
    sorted: [],
    minimum: null,
    comparisons,
    swaps,
    description: 'Ready! Merge Sort will divide the array into smaller parts and merge them in sorted order.',
  })

  function mergeSort(left, right) {
    if (left >= right) return

    const middle = Math.floor((left + right) / 2)

    frames.push({
      array: [...values],
      comparing: [],
      swapping: [],
      sorted: [],
      minimum: null,
      comparisons,
      swaps,
      description: `Dividing the array from position ${left + 1} to ${right + 1} into two halves.`,
    })

    mergeSort(left, middle)
    mergeSort(middle + 1, right)

    const leftPart = values.slice(left, middle + 1)
    const rightPart = values.slice(middle + 1, right + 1)

    let i = 0
    let j = 0
    let k = left

    while (i < leftPart.length && j < rightPart.length) {
      comparisons++

      frames.push({
        array: [...values],
        comparing: [left + i, middle + 1 + j],
        swapping: [],
        sorted: [],
        minimum: null,
        comparisons,
        swaps,
        description: `Comparing ${leftPart[i]} and ${rightPart[j]} to decide which comes first.`,
      })

      if (leftPart[i] <= rightPart[j]) {
        values[k] = leftPart[i]
        i++
      } else {
        values[k] = rightPart[j]
        j++
      }

      swaps++
      k++

      frames.push({
        array: [...values],
        comparing: [],
        swapping: [k - 1],
        sorted: [],
        minimum: null,
        comparisons,
        swaps,
        description: `Placing ${values[k - 1]} into its correct position.`,
      })
    }

    while (i < leftPart.length) {
      values[k] = leftPart[i]
      i++
      k++
      swaps++
    }

    while (j < rightPart.length) {
      values[k] = rightPart[j]
      j++
      k++
      swaps++
    }

    frames.push({
      array: [...values],
      comparing: [],
      swapping: [],
      sorted: Array.from({ length: right - left + 1 }, (_, index) => left + index),
      minimum: null,
      comparisons,
      swaps,
      description: `The section from position ${left + 1} to ${right + 1} is now merged in sorted order.`,
    })
  }

  mergeSort(0, values.length - 1)

  frames.push({
    array: [...values],
    comparing: [],
    swapping: [],
    sorted: values.map((_, index) => index),
    minimum: null,
    comparisons,
    swaps,
    description: 'Sorting complete! The entire array is now sorted.',
  })

  return frames
}

function createQuickSortSteps(input) {
  const values = [...input]
  const frames = []

  let comparisons = 0
  let swaps = 0

  frames.push({
    array: [...values],
    comparing: [],
    swapping: [],
    sorted: [],
    minimum: null,
    pivotIndex: null,
    comparisons,
    swaps,
    description: 'Ready! Quick Sort will choose a pivot and partition the array.',
  })

  function quickSort(low, high) {
    if (low > high) return

    if (low === high) {
      frames.push({
        array: [...values],
        comparing: [],
        swapping: [],
        sorted: [low],
        minimum: null,
        pivotIndex: null,
        comparisons,
        swaps,
        description: `${values[low]} is in its correct position.`,
      })
      return
    }

    const pivot = values[high]
    let i = low - 1

    frames.push({
      array: [...values],
      comparing: [],
      swapping: [],
      sorted: [],
      minimum: null,
      pivotIndex: high,
      comparisons,
      swaps,
      description: `Choosing ${pivot} as the pivot. We will move smaller elements to its left.`,
    })

    for (let j = low; j < high; j++) {
      comparisons++

      frames.push({
        array: [...values],
        comparing: [j, high],
        swapping: [],
        sorted: [],
        minimum: null,
        pivotIndex: high,
        comparisons,
        swaps,
        description: `Comparing ${values[j]} with pivot ${pivot}.`,
      })

      if (values[j] < pivot) {
        i++

        if (i !== j) {
          ;[values[i], values[j]] = [values[j], values[i]]
          swaps++

          frames.push({
            array: [...values],
            comparing: [],
            swapping: [i, j],
            sorted: [],
            minimum: null,
            pivotIndex: high,
            comparisons,
            swaps,
            description: `${values[i]} moves to the left side of the pivot.`,
          })
        }
      }
    }

    if (i + 1 !== high) {
      ;[values[i + 1], values[high]] = [values[high], values[i + 1]]
      swaps++
    }

    const pivotPosition = i + 1

    frames.push({
      array: [...values],
      comparing: [],
      swapping: [pivotPosition],
      sorted: [pivotPosition],
      minimum: null,
      pivotIndex: pivotPosition,
      comparisons,
      swaps,
      description: `Pivot ${values[pivotPosition]} is now in its correct position.`,
    })

    quickSort(low, pivotPosition - 1)
    quickSort(pivotPosition + 1, high)
  }

  quickSort(0, values.length - 1)

  frames.push({
    array: [...values],
    comparing: [],
    swapping: [],
    sorted: values.map((_, index) => index),
    minimum: null,
    pivotIndex: null,
    comparisons,
    swaps,
    description: 'Sorting complete! The entire array is now sorted.',
  })

  return frames
}

// ---------- SEARCHING ----------
function searchFrame(array, extra) {
  return {
    array: [...array],
    comparing: [],
    swapping: [],
    sorted: [],
    minimum: null,
    pivotIndex: null,
    swaps: 0,
    foundIndex: null,
    eliminated: [],
    low: null,
    middle: null,
    high: null,
    ...extra,
  }
}

function createLinearSearchSteps(input, target) {
  const values = [...input]
  const frames = [searchFrame(values, {
    comparisons: 0,
    description: `Ready! Linear Search will look for ${target}, one element at a time.`,
  })]
  const checked = []
  let comparisons = 0

  for (let i = 0; i < values.length; i++) {
    comparisons++

    frames.push(searchFrame(values, {
      comparing: [i],
      eliminated: [...checked],
      comparisons,
      description: `Checking index ${i}: is ${values[i]} equal to ${target}?`,
    }))

    if (values[i] === target) {
      frames.push(searchFrame(values, {
        foundIndex: i,
        eliminated: [...checked],
        comparisons,
        description: `Found ${target} at index ${i} after ${comparisons} comparison(s).`,
      }))
      return frames
    }

    checked.push(i)
  }

  frames.push(searchFrame(values, {
    eliminated: [...checked],
    comparisons,
    description: `${target} is not in the array. All ${values.length} elements were checked.`,
  }))

  return frames
}

function createBinarySearchSteps(input, target) {
  // Binary Search only works on sorted data, so sort a copy first
  const values = [...input].sort((a, b) => a - b)
  let low = 0
  let high = values.length - 1
  let comparisons = 0

  const outside = () => values
    .map((_, index) => index)
    .filter((index) => index < low || index > high)

  const frames = [searchFrame(values, {
    low,
    high,
    comparisons,
    description: `The array has been sorted. Binary Search will now look for ${target}.`,
  })]

  while (low <= high) {
    const middle = Math.floor((low + high) / 2)
    comparisons++

    frames.push(searchFrame(values, {
      low,
      middle,
      high,
      eliminated: outside(),
      comparisons,
      description: `Range is index ${low} to ${high}. Comparing middle value ${values[middle]} with ${target}.`,
    }))

    if (values[middle] === target) {
      frames.push(searchFrame(values, {
        foundIndex: middle,
        eliminated: outside(),
        comparisons,
        description: `Found ${target} at index ${middle} after ${comparisons} comparison(s).`,
      }))
      return frames
    }

    let reason
    if (values[middle] < target) {
      low = middle + 1
      reason = `${values[middle]} is smaller than ${target}, so discard the left half.`
    } else {
      high = middle - 1
      reason = `${values[middle]} is larger than ${target}, so discard the right half.`
    }

    frames.push(searchFrame(values, {
      low: low <= high ? low : null,
      high: low <= high ? high : null,
      eliminated: outside(),
      comparisons,
      description: reason,
    }))
  }

  frames.push(searchFrame(values, {
    eliminated: values.map((_, index) => index),
    comparisons,
    description: `${target} is not in the array. The search range is empty.`,
  }))

  return frames
}

function createTimeline(input, algorithm, target) {
  if (algorithm === 'Linear Search') {
    return createLinearSearchSteps(input, target)
  }

  if (algorithm === 'Binary Search') {
    return createBinarySearchSteps(input, target)
  }

  if (algorithm === 'Selection Sort') {
    return createSelectionSortSteps(input)
  }

  if (algorithm === 'Insertion Sort') {
    return createInsertionSortSteps(input)
  }

  if (algorithm === 'Merge Sort') {
    return createMergeSortSteps(input)
  }

  if (algorithm === 'Quick Sort') {
    return createQuickSortSteps(input)
  }

  return createBubbleSortSteps(input)
}

function App() {
  const [selected, setSelected] = useState('Bubble Sort')
  const [array, setArray] = useState(initialArray)
  const [timeline, setTimeline] = useState(() => createTimeline(initialArray, 'Bubble Sort'))
  const [target, setTarget] = useState(63)
  const [targetInput, setTargetInput] = useState('63')
  const [stepIndex, setStepIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [speed, setSpeed] = useState(500)
  const [arraySize, setArraySize] = useState(12)

  const currentAlgorithm = algorithms.find((item) => item.name === selected)
  const currentFrame = timeline[stepIndex]
  const isSearch = currentAlgorithm.category === 'Searching'
  const isFinished = stepIndex === timeline.length - 1

  useEffect(() => {
    if (!isPlaying) return

    if (stepIndex >= timeline.length - 1) {
      setIsPlaying(false)
      return
    }

    const timer = setTimeout(() => {
      setStepIndex((previous) => previous + 1)
    }, speed)

    return () => clearTimeout(timer)
  }, [isPlaying, stepIndex, timeline, speed])

  function loadTimeline(values, name, value) {
    setTimeline(createTimeline(values, name, value))
    setStepIndex(0)
    setIsPlaying(false)
  }

  function generateArray(size = arraySize) {
    const newArray = Array.from(
      { length: size },
      () => Math.floor(Math.random() * 90) + 10
    )
    // Pick a target that exists in the new array
    const newTarget = newArray[Math.floor(Math.random() * newArray.length)]

    setArray(newArray)
    setTarget(newTarget)
    setTargetInput(String(newTarget))
    loadTimeline(newArray, selected, newTarget)
  }

  function resetArray() {
    setArray(initialArray)
    setArraySize(initialArray.length)
    setTarget(63)
    setTargetInput('63')
    loadTimeline(initialArray, selected, 63)
  }

  function changeTarget(text) {
    setTargetInput(text)
    if (text === '') return

    const value = Number(text)
    setTarget(value)
    loadTimeline(array, selected, value)
  }

  function togglePlay() {
    if (isFinished) {
      setStepIndex(0)
      setIsPlaying(true)
      return
    }

    setIsPlaying((previous) => !previous)
  }

  function nextStep() {
    setIsPlaying(false)
    setStepIndex((previous) => Math.min(previous + 1, timeline.length - 1))
  }

  function previousStep() {
    setIsPlaying(false)
    setStepIndex((previous) => Math.max(previous - 1, 0))
  }

  function changeAlgorithm(name) {
    setSelected(name)
    loadTimeline(array, name, target)
  }

  function changeArraySize(size) {
    setArraySize(size)
    generateArray(size)
  }

  return (
    <main className="app">
      <nav className="navbar">
        <a href="#home" className="brand">
          <span className="brand-icon">A<span>.</span></span>
          <span>ALGO<span>VISUAL</span></span>
        </a>

        <div className="nav-links">
          <a href="#home" className="active">Home</a>
          <a href="#explore">Algorithms</a>
          <a href="#visualizer">Visualizer</a>
          <a href="#about">About</a>
        </div>

        <a href="#explore" className="nav-button">Explore <span>↗</span></a>
      </nav>

      <section className="hero" id="home">
        <div className="hero-content">
          <div className="eyebrow"><span className="live-dot" /> INTERACTIVE LEARNING PLATFORM</div>

          <h1>UNDERSTAND<br />THE <span>LOGIC.</span><br />SEE THE MAGIC.</h1>

          <p className="hero-description">
            Stop memorizing algorithms. Start understanding them.
            Explore how data structures and algorithms work through
            interactive visualizations.
          </p>

          <div className="hero-actions">
            <a href="#explore" className="primary-button">Explore Algorithms <span>↗</span></a>
            <a href="#visualizer" className="secondary-button">Try Visualizer <span>▷</span></a>
          </div>

          <div className="hero-stats">
            <div><strong>07</strong><span>ALGORITHMS</span></div>
            <div><strong>02</strong><span>CATEGORIES</span></div>
            <div><strong>∞</strong><span>WAYS TO LEARN</span></div>
          </div>
        </div>

        <div className="hero-art">
          <div className="art-label">01 / VISUALIZE</div>
          <div className="art-grid" />
          <div className="floating-card card-top">
            <span>TIME COMPLEXITY</span><strong>O(n²)</strong>
          </div>
          <div className="bars">
            {[35, 65, 46, 85, 55, 100, 72, 43, 90, 60, 78, 30].map((height, index) => (
              <div key={index} className={`bar bar-${index % 4}`} style={{ height: `${height}%` }}>
                <span>{height}</span>
              </div>
            ))}
          </div>
          <div className="floating-card card-bottom">
            <span>ARRAY STATUS</span><strong><i /> READY TO SORT</strong>
          </div>
          <div className="art-index">AV — 001</div>
        </div>
      </section>

      <section className="explore-section" id="explore">
        <div className="section-heading">
          <div>
            <div className="eyebrow">THE LIBRARY / 01</div>
            <h2>Explore <span>Algorithms.</span></h2>
            <p>Choose an algorithm and discover the logic behind it.</p>
          </div>
          <span className="section-count">07 / AVAILABLE</span>
        </div>

        <div className="algorithm-grid">
          {algorithms.map((algorithm, index) => (
            <button
              className={`algorithm-card ${selected === algorithm.name ? 'selected' : ''}`}
              key={algorithm.name}
              onClick={() => {
                changeAlgorithm(algorithm.name)
                document.getElementById('visualizer')?.scrollIntoView({ behavior: 'smooth' })
              }}
            >
              <div className="card-topline">
                <span>0{index + 1}</span>
                <span className="card-arrow">↗</span>
              </div>
              <span className="category-tag">{algorithm.category}</span>
              <h3>{algorithm.name}</h3>
              <p>{algorithm.description}</p>
              <div className="card-footer">
                <span>TIME COMPLEXITY</span>
                <strong>{algorithm.complexity}</strong>
              </div>
            </button>
          ))}
        </div>
      </section>

      <section className="visualizer-section" id="visualizer">
        <div className="section-heading">
          <div>
            <div className="eyebrow">THE PLAYGROUND / 02</div>
            <h2>See it <span>in action.</span></h2>
            <p>Experiment with an array and watch {selected} work.</p>
          </div>
          <span className="workspace-status"><i /> WORKSPACE READY</span>
        </div>

        <div className="workspace">
          <div className="workspace-header">
            <div>
              <span className="window-dot red" />
              <span className="window-dot yellow" />
              <span className="window-dot green" />
            </div>
            <span>ALGOVISUAL / INTERACTIVE WORKSPACE</span>
            <span>01.00</span>
          </div>

          <div className="workspace-body">
            <aside className="workspace-sidebar">
              <span className="sidebar-label">SELECT ALGORITHM</span>
              {algorithms.map((algorithm) => (
                <button
                  key={algorithm.name}
                  className={selected === algorithm.name ? 'algorithm-option active-option' : 'algorithm-option'}
                  onClick={() => changeAlgorithm(algorithm.name)}
                >
                  <span>{algorithm.category === 'Sorting' ? '↕' : '⌕'}</span>
                  {algorithm.name}
                </button>
              ))}
            </aside>

            <div className="visualization">
              <div className="visualization-heading">
                <div>
                  <span className="category-tag">{currentAlgorithm.category}</span>
                  <h3>{selected}</h3>
                </div>
                <span className="complexity-label">{currentAlgorithm.complexity}</span>
              </div>

                  <div className="chart animated-chart">
                    {currentFrame.array.map((value, index) => {
                      const isSorted = currentFrame.sorted.includes(index)
                      const isSwapping = currentFrame.swapping.includes(index)
                      const isComparing = currentFrame.comparing.includes(index)
                      const isPivot = selected === 'Quick Sort' && currentFrame.pivotIndex === index
                      const isMinimum = selected === 'Selection Sort' && currentFrame.minimum === index
                      const isKey = selected === 'Insertion Sort' && currentFrame.keyIndex === index
                      const isFound = isSearch && currentFrame.foundIndex === index
                      const isMiddle = isSearch && currentFrame.middle === index
                      const isEliminated = isSearch && currentFrame.eliminated.includes(index)
                      const marker = !isSearch ? '' : [
                        currentFrame.low === index && 'L',
                        currentFrame.middle === index && 'M',
                        currentFrame.high === index && 'H',
                      ].filter(Boolean).join(' ')

                     let barClass = ''

if (isFound) barClass = 'found-bar'
else if (isMiddle) barClass = 'middle-bar'
else if (isEliminated) barClass = 'eliminated-bar'
else if (isSorted) barClass = 'sorted-bar'
else if (isSwapping) barClass = 'swapping-bar'
else if (isPivot) barClass = 'pivot-bar'
else if (isKey) barClass = 'key-bar'
else if (isMinimum) barClass = 'minimum-bar'
else if (isComparing) barClass = 'comparing-bar'

                      return (
                        <div className="chart-column" key={index}>
                          <div
                            className={`chart-bar ${barClass}`}
                            style={{ height: `${value}%` }}
                          >
                            <span>{value}</span>
                          </div>
                          <small>{index}</small>
                          {isSearch && <b className="range-marker">{marker}</b>}
                        </div>
                      )
                    })}
                  </div>

                  <div className="chart-legend">
                    {isSearch ? (
                      <>
                        <span><i className="legend-unsorted" /> NOT CHECKED</span>
                        {selected === 'Linear Search' ? (
                          <span><i className="legend-comparing" /> CHECKING</span>
                        ) : (
                          <span><i className="legend-middle" /> MIDDLE (L / M / H)</span>
                        )}
                        <span><i className="legend-eliminated" /> RULED OUT</span>
                        <span><i className="legend-sorted" /> FOUND</span>
                      </>
                    ) : (
                      <>{selected === 'Quick Sort' && (
  <span><i className="legend-pivot" /> PIVOT</span>
)}
  <span><i className="legend-unsorted" /> UNSORTED</span>
  <span><i className="legend-comparing" /> COMPARING</span>

  {selected === 'Selection Sort' && (
    <span><i className="legend-minimum" /> CURRENT MINIMUM</span>
  )}

  {selected === 'Insertion Sort' && (
    <span><i className="legend-key" /> CURRENT KEY</span>
  )}

  <span><i className="legend-swapping" /> SWAPPING</span>
  <span><i className="legend-sorted" /> SORTED</span>
</>
                    )}
                  </div>

                  <div className="algorithm-message">
                    <span>LIVE EXPLANATION</span>
                    <p>{currentFrame.description}</p>
                  </div>

                  <div className="metrics">
                    <div><span>COMPARISONS</span><strong>{currentFrame.comparisons}</strong></div>
                    <div>
                      <span>{isSearch ? 'TARGET' : 'SWAPS'}</span>
                      <strong>{isSearch ? target : currentFrame.swaps}</strong>
                    </div>
                    <div><span>PROGRESS</span><strong>{stepIndex + 1} / {timeline.length}</strong></div>
                  </div>

                  <div className="controls">
                    <button className="control-button" onClick={resetArray}>↺ Reset</button>
                    <button className="control-button" onClick={() => generateArray()}>⚄ Generate</button>
                    <div className="control-spacer" />
                    <button className="control-button" onClick={previousStep} disabled={stepIndex === 0}>← Back</button>
                    <button className="next-button" onClick={togglePlay}>
                      {isPlaying ? 'Ⅱ Pause' : isFinished ? '↻ Replay' : '▷ Play'}
                    </button>
                    <button className="control-button" onClick={nextStep} disabled={isFinished}>Next →</button>
                  </div>

                  <div className="settings-row">
                    {isSearch && (
                      <label>
                        SEARCH FOR
                        <input
                          type="number"
                          value={targetInput}
                          onChange={(event) => changeTarget(event.target.value)}
                        />
                      </label>
                    )}

                    <label>
                      ARRAY SIZE
                      <select
                        value={arraySize}
                        onChange={(event) => changeArraySize(Number(event.target.value))}
                      >
                        <option value={6}>6 elements</option>
                        <option value={8}>8 elements</option>
                        <option value={12}>12 elements</option>
                        <option value={16}>16 elements</option>
                        <option value={20}>20 elements</option>
                      </select>
                    </label>

                    <label>
                      SPEED
                      <select value={speed} onChange={(event) => setSpeed(Number(event.target.value))}>
                        <option value={1000}>0.5× Slow</option>
                        <option value={500}>1× Normal</option>
                        <option value={200}>2.5× Fast</option>
                        <option value={75}>5× Very fast</option>
                      </select>
                    </label>
                  </div>

                  {isFinished && (
                    <div className="completion-message">
                      {!isSearch
                        ? '✓ Array sorted successfully!'
                        : currentFrame.foundIndex !== null
                          ? `✓ ${target} found at index ${currentFrame.foundIndex}`
                          : `✕ ${target} was not found`}
                    </div>
                  )}
              <p className="workspace-note">
                {selected} · Real comparisons · Step-by-step execution
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="about-section" id="about">
        <div className="about-number">03 / THE IDEA</div>
        <h2>LEARN BY<br /><span>VISUALIZING.</span></h2>
        <p>Because understanding an algorithm should be as simple as watching it work.</p>
        <a href="#explore" className="primary-button">Start Exploring ↗</a>
      </section>

      <footer>
        <a href="#home" className="brand">
          <span className="brand-icon">A<span>.</span></span>
          <span>ALGO<span>VISUAL</span></span>
        </a>
        <p>MADE TO MAKE LOGIC VISIBLE.</p>
        <span>© 2026 ALGOVISUAL</span>
      </footer>
    </main>
  )
}

export default App
