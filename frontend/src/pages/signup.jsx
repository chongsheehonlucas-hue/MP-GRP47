
import { useEffect, useRef, useState } from 'react'
import "./AccountPages.css";
function Signup({ onGoLogin }) {
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const [accountCreated, setAccountCreated] = useState(false)
  const [secondsLeft, setSecondsLeft] = useState(5)
  const successDialog = useRef(null)

  useEffect(() => {
    if (!accountCreated) return
    const dialog = successDialog.current
    dialog.showModal()
    setSecondsLeft(5)

    const countdown = setInterval(() => {
    setSecondsLeft(seconds => Math.max(seconds - 1, 0))
  }, 1000)

    const redirect = setTimeout(() => {
      onGoLogin()
    }, 5000)

    return () => {
      clearInterval(countdown)
      clearTimeout(redirect)
      dialog.close()
    }
  }, [accountCreated, onGoLogin])

  async function handleSignup(event) {
    event.preventDefault()

    // Frontend validation
    if (password !== confirmPassword) {
      setMessage('Passwords do not match.')
      return
    }

    setLoading(true)
    setMessage('Creating account...')

    try {
      // Send registration information to FastAPI
      const response = await fetch(
        '/api/register',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            username,
            email,
            password
          })
        }
      )

      // Read the backend response
      const data = await response.json()

    //   Error detail set in auth.py 
      if (!response.ok) {
        if (typeof data.detail === 'string') {
          setMessage(data.detail)
        } else {
          setMessage('Please check your registration details.')
        }
        return
      }

      // Registration successful
      setMessage(data.message)
      setPassword('')
      setConfirmPassword('')
      setAccountCreated(true)

    } catch {
      setMessage('Cannot connect to the server.')

    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="account-page signup-page">
      <h1>Create an Account</h1>
      <h2>Digital Forensics Learning Tool</h2>
{/* Function call */}
      <form onSubmit={handleSignup}>

        <div>
          <label htmlFor="username">Username:</label>
          <input
            id="username"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            minLength={3}
            maxLength={50}
            pattern="[A-Za-z0-9_]+"
            required
          />
        </div>

        <div>
          <label htmlFor="email">Email:</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div>
          <label htmlFor="password">Password:</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            minLength={12}
            maxLength={128}
            autoComplete="new-password"
            required
          />
        </div>

        <div>
          <label htmlFor="confirmPassword">
            Confirm Password:
          </label>
          <input
            id="confirmPassword"
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit" disabled={loading || accountCreated}>
          {loading ? 'Creating Account...' : 'Create Account'}
        </button>
      </form>

      <p role="status">{message}</p>

      <button type="button" onClick={onGoLogin}>
        Back to Login
      </button>
      
      <dialog
        ref={successDialog}
        className="signup-success-dialog"
        aria-labelledby="signup-success-title"
        aria-describedby="signup-success-description"
        onCancel={() => setAccountCreated(false)}
      >

        <h2 id="signup-success-title">
          Account created!
        </h2>

        <p id="signup-success-description" aria-live="polite">
          Your account was created successfully.
          Redirecting back to the login page in {secondsLeft} seconds.
        </p>

        <button
          type="button"
          autoFocus
          onClick={onGoLogin}
        >
          Go to login now
        </button>
      </dialog>
    </div>
  )
}

export default Signup
