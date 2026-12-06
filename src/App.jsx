import { useState } from 'react'
import './App.css'

//Step 1: Main Container Component (CC) for application:
function App() {
  //Step 2: State Hook for Checkboxes:
  const [filters, setFilters] = useState([{}]);

  return (
    <>
      <h1>Jammming</h1>
    </>
  );
}

export default App
