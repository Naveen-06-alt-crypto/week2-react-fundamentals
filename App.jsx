import { useState } from 'react'

export default function App() {
  const [count, setCount] = useState(0)
  return (
    <main className="container">
      <h1>Week 2 – React Fundamentals</h1>
      <p>Your fresh React project is ready.</p>
      <section className="card">
        <h2>React state example</h2>
        <p>Button clicked: {count} times</p>
        <button onClick={() => setCount((value) => value + 1)}>Click me</button>
      </section>
    </main>
  )
}
