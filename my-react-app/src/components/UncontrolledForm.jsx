import { useRef, useState } from 'react'

function UncontrolledForm() {
  const inputRef = useRef(null)
  const [submittedValue, setSubmittedValue] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmittedValue(inputRef.current.value)
    inputRef.current.value = ''
  }

  return (
    <div className="card">
      <h2>Uncontrolled Form</h2>
      <p className="description">
        Це неконтрольований компонент. Значення input отримується через useRef.
      </p>

      <form onSubmit={handleSubmit} className="form">
        <input
          type="text"
          placeholder="Введіть текст"
          ref={inputRef}
          className="input"
        />
        <button type="submit" className="button">
          Надіслати
        </button>
      </form>

      {submittedValue && (
        <p className="result">
          Введене значення: <strong>{submittedValue}</strong>
        </p>
      )}
    </div>
  )
}

export default UncontrolledForm