import { useState } from 'react'

function ControlledForm() {
  const [name, setName] = useState('')
  const [submittedName, setSubmittedName] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmittedName(name)
    setName('')
  }

  return (
    <div className="card">
      <h2>Controlled Form</h2>
      <p className="description">
        Це контрольований компонент. Значення input керується через useState.
      </p>

      <form onSubmit={handleSubmit} className="form">
        <input
          type="text"
          placeholder="Введіть ім'я"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="input"
        />
        <button type="submit" className="button">
          Надіслати
        </button>
      </form>

      {submittedName && (
        <p className="result">
          Введене ім'я: <strong>{submittedName}</strong>
        </p>
      )}
    </div>
  )
}

export default ControlledForm