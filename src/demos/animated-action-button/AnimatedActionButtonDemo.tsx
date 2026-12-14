import AnimatedActionButton from '../../components/AnimatedActionButton'
import './AnimatedActionButtonDemo.css'

function simulateSuccess(): Promise<void> {
  return new Promise((resolve) => {
    window.setTimeout(resolve, 850)
  })
}

async function simulateFailure(): Promise<void> {
  await new Promise<void>((resolve) => {
    window.setTimeout(resolve, 850)
  })
  throw new Error('The simulated action failed.')
}

function AnimatedActionButtonDemo() {
  return (
    <main className="action-demo-page">
      <header className="action-demo-header">
        <p className="action-demo-eyebrow">MOTION &amp; STATE</p>
        <h1>Animated action button</h1>
        <p>
          Each button starts a short simulated action. Try success or failure,
          then activate it again to replay the transition.
        </p>
      </header>

      <section
        className="action-demo-card"
        aria-labelledby="action-demo-heading"
      >
        <h2 id="action-demo-heading">Choose an outcome</h2>
        <p className="action-demo-description">
          The button announces loading and its result, blocks duplicate
          submissions while working, and can be activated again to replay.
        </p>
        <div className="action-demo-buttons">
          <AnimatedActionButton
            label="Simulate success"
            successMessage="Success. The simulated action finished."
            onAction={simulateSuccess}
          />
          <AnimatedActionButton
            label="Simulate failure"
            errorMessage="Error. The simulated action failed. Try again."
            onAction={simulateFailure}
          />
        </div>
      </section>
    </main>
  )
}

export default AnimatedActionButtonDemo
