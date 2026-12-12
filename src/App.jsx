
import { useState } from 'react'
import './App.css'

const algorithms = [
  { name: 'Bubble Sort', category: 'Sorting', complexity: 'O(n²)', description: 'Repeatedly compares adjacent elements and swaps them if they are in the wrong order.' },
  { name: 'Selection Sort', category: 'Sorting', complexity: 'O(n²)', description: 'Finds the smallest element and places it at the beginning of the unsorted section.' },
  { name: 'Insertion Sort', category: 'Sorting', complexity: 'O(n²)', description: 'Builds a sorted array one element at a time by inserting each element into its correct position.' },
  { name: 'Merge Sort', category: 'Sorting', complexity: 'O(n log n)', description: 'Divides the array into smaller parts, sorts them and merges the results.' },
  { name: 'Quick Sort', category: 'Sorting', complexity: 'O(n log n)', description: 'Partitions an array around a pivot and recursively sorts both sides.' },
  { name: 'Linear Search', category: 'Searching', complexity: 'O(n)', description: 'Checks each element sequentially until the target is found.' },
  { name: 'Binary Search', category: 'Searching', complexity: 'O(log n)', description: 'Repeatedly halves a sorted search range to find the target.' },
]

const initialArray = [72, 35, 91, 48, 20, 63, 84, 12, 56, 43, 98, 27]

function App() {
  const [selected, setSelected] = useState('Bubble Sort')
  const [array, setArray] = useState(initialArray)
  const [steps, setSteps] = useState(0)
  const [running, setRunning] = useState(false)

  const currentAlgorithm = algorithms.find((item) => item.name === selected)

  function generateArray() {
    setArray(Array.from({ length: 12 }, () => Math.floor(Math.random() * 90) + 10))
    setSteps(0)
    setRunning(false)
  }

  function resetArray() {
    setArray(initialArray)
    setSteps(0)
    setRunning(false)
  }

  function nextStep() {
    setSteps((previous) => previous + 1)
  }

  return (
    <main className="app">
      <nav className="navbar">
        <a href="#" className="brand">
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
          <div className="floating-card card-top"> <span>TIME COMPLEXITY</span><strong>O(n log n)</strong></div>
          <div className="bars">
            {[35, 65, 46, 85, 55, 100, 72, 43, 90, 60, 78, 30].map((height, index) => (
              <div key={index} className={`bar bar-${index % 4}`} style={{ height: `${height}%` }}>
                <span>{height}</span>
              </div>
            ))}
          </div>
          <div className="floating-card card-bottom"><span>ARRAY STATUS</span><strong><i /> READY TO SORT</strong></div>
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
                setSelected(algorithm.name)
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
            <p>Experiment with an array and explore the visualization workspace.</p>
          </div>
          <span className="workspace-status"><i /> WORKSPACE READY</span>
        </div>

        <div className="workspace">
          <div className="workspace-header">
            <div><span className="window-dot red" /><span className="window-dot yellow" /><span className="window-dot green" /></div>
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
                  onClick={() => setSelected(algorithm.name)}
                >
                  <span>{algorithm.category === 'Sorting' ? '↕' : '⌕'}</span>
                  {algorithm.name}
                </button>
              ))}
            </aside>

            <div className="visualization">
              <div className="visualization-heading">
                <div><span className="category-tag">{currentAlgorithm.category}</span><h3>{selected}</h3></div>
                <span className="complexity-label">{currentAlgorithm.complexity}</span>
              </div>

              <div className="chart">
                {array.map((value, index) => (
                  <div className="chart-column" key={index}>
                    <div className="chart-bar" style={{ height: `${value}%` }}>
                      <span>{value}</span>
                    </div>
                    <small>{index}</small>
                  </div>
                ))}
              </div>

              <div className="chart-legend"><span><i /> ARRAY ELEMENTS</span><span>INDEX / VALUE</span></div>

              <div className="controls">
                <button className="control-button" onClick={resetArray}>↺ Reset</button>
                <button className="control-button" onClick={generateArray}>⚄ Generate</button>
                <div className="control-spacer" />
                <span className="step-counter">STEPS: {steps}</span>
                <button className="next-button" onClick={nextStep}>Next Step →</button>
              </div>
              <p className="workspace-note">Preview workspace · Full algorithm animation coming next.</p>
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
        <a href="#home" className="brand"><span className="brand-icon">A<span>.</span></span><span>ALGO<span>VISUAL</span></span></a>
        <p>MADE TO MAKE LOGIC VISIBLE.</p>
        <span>© 2026 ALGOVISUAL</span>
      </footer>
    </main>
  )
}

export default App
