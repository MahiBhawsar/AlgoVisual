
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
    comparisons,
    swaps,
    description: 'Sorting complete! The entire array is now sorted.',
  })

  return frames
}

function App() {
  const [selected, setSelected] = useState('Bubble Sort')
  const [array, setArray] = useState(initialArray)
  const [timeline, setTimeline] = useState(() => createBubbleSortSteps(initialArray))
  const [stepIndex, setStepIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [speed, setSpeed] = useState(500)
  const [arraySize, setArraySize] = useState(12)

  const currentAlgorithm = algorithms.find((item) => item.name === selected)
  const currentFrame = timeline[stepIndex]
  const isBubbleSort = selected === 'Bubble Sort'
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

  function generateArray() {
    const newArray = Array.from(
      { length: arraySize },
      () => Math.floor(Math.random() * 90) + 10
    )

    setArray(newArray)
    setTimeline(createBubbleSortSteps(newArray))
    setStepIndex(0)
    setIsPlaying(false)
  }

  function resetArray() {
    setArray(initialArray)
    setArraySize(initialArray.length)
    setTimeline(createBubbleSortSteps(initialArray))
    setStepIndex(0)
    setIsPlaying(false)
  }

  function startSorting() {
    if (!isBubbleSort) return

    const newTimeline = createBubbleSortSteps(array)
    setTimeline(newTimeline)
    setStepIndex(0)
    setIsPlaying(true)
  }

  function togglePlay() {
    if (!isBubbleSort) return

    if (isFinished) {
      setStepIndex(0)
      setIsPlaying(true)
      return
    }

    setIsPlaying((previous) => !previous)
  }

  function nextStep() {
    if (!isBubbleSort) return
    setIsPlaying(false)
    setStepIndex((previous) => Math.min(previous + 1, timeline.length - 1))
  }

  function previousStep() {
    if (!isBubbleSort) return
    setIsPlaying(false)
    setStepIndex((previous) => Math.max(previous - 1, 0))
  }

  function changeAlgorithm(name) {
    setSelected(name)
    setIsPlaying(false)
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
            <p>Experiment with an array and watch Bubble Sort work.</p>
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

              {isBubbleSort ? (
                <>
                  <div className="chart animated-chart">
                    {currentFrame.array.map((value, index) => {
                      const isSorted = currentFrame.sorted.includes(index)
                      const isSwapping = currentFrame.swapping.includes(index)
                      const isComparing = currentFrame.comparing.includes(index)

                      let barClass = ''
                      if (isSorted) barClass = 'sorted-bar'
                      else if (isSwapping) barClass = 'swapping-bar'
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
                        </div>
                      )
                    })}
                  </div>

                  <div className="chart-legend">
                    <span><i className="legend-unsorted" /> UNSORTED</span>
                    <span><i className="legend-comparing" /> COMPARING</span>
                    <span><i className="legend-swapping" /> SWAPPING</span>
                    <span><i className="legend-sorted" /> SORTED</span>
                  </div>

                  <div className="algorithm-message">
                    <span>LIVE EXPLANATION</span>
                    <p>{currentFrame.description}</p>
                  </div>

                  <div className="metrics">
                    <div><span>COMPARISONS</span><strong>{currentFrame.comparisons}</strong></div>
                    <div><span>SWAPS</span><strong>{currentFrame.swaps}</strong></div>
                    <div><span>PROGRESS</span><strong>{stepIndex + 1} / {timeline.length}</strong></div>
                  </div>

                  <div className="controls">
                    <button className="control-button" onClick={resetArray}>↺ Reset</button>
                    <button className="control-button" onClick={generateArray}>⚄ Generate</button>
                    <div className="control-spacer" />
                    <button className="control-button" onClick={previousStep} disabled={stepIndex === 0}>← Back</button>
                    <button className="next-button" onClick={togglePlay}>
                      {isPlaying ? 'Ⅱ Pause' : isFinished ? '↻ Replay' : '▷ Play'}
                    </button>
                    <button className="control-button" onClick={nextStep} disabled={isFinished}>Next →</button>
                  </div>

                  <div className="settings-row">
                    <label>
                      ARRAY SIZE
                      <select
                        value={arraySize}
                        onChange={(event) => {
                          setArraySize(Number(event.target.value))
                          setIsPlaying(false)
                        }}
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
                      ✓ Array sorted successfully!
                    </div>
                  )}
                </>
              ) : (
                <div className="coming-soon">
                  <span>COMING NEXT</span>
                  <h3>{selected}</h3>
                  <p>This algorithm will be added to the interactive visualizer in an upcoming development phase.</p>
                  <button className="next-button" onClick={() => changeAlgorithm('Bubble Sort')}>
                    Explore Bubble Sort →
                  </button>
                </div>
              )}

              <p className="workspace-note">
                {isBubbleSort
                  ? 'Bubble Sort · Real comparisons · Real swaps · Step-by-step execution'
                  : 'This algorithm is currently in the development roadmap.'}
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
