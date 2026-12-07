import { useState } from 'react'
import './App.css'
//Step 12: Import Search Results & Mock Data from data(folder):
//import searchResults from './data/searchResults.js';
import mockData from './data/mockData.js';
import songResults from './data/searchResults.js';

//Step 21: Import Presentational Components (PC):
import Checkboxes from './data/checkboxes.jsx';

//Step 1: Main Container Component (CC) for application:
function App() {

  //Step 2: State Hook for Checkboxes:
  const [filters, setFilters] = useState([]);

  //Step 14: Event Handler Function (EHF) for checkbox filters:
  const handleFilters = (filter) => {
    setFilters((prev) => [mockData[filter], ...prev]);
    //setFilters(mockData[filter]);
  };

  return (
    <>
      <h1>Jammming</h1>
      {/*Step 13 */}
      <Checkboxes filterBy={filters} handle={handleFilters} />
    </>
  );
}

export default App;