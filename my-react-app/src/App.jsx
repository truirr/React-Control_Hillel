import ControlledForm from './components/ControlledForm'
import UncontrolledForm from './components/UncontrolledForm'
import DataFetcher from './components/DataFetcher'
import './index.css'

function App() {
  return (
    <div className="app">
      <div className="container">
        <h1>ДЗ React: Controlled / Uncontrolled / useEffect</h1>

        <ControlledForm />
        <UncontrolledForm />
        <DataFetcher />
      </div>
    </div>
  )
}

export default App