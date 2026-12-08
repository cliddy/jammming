//Import State Hooks & Effect Hooks from React:
import { useState, useEffect } from 'react'

//Import PCs:
import CheckboxFilter from './presentationalComponents/checkboxFilter.jsx';

//Import Mock Data:
import searchMockData from './mockUpData/mockSearchData.jsx';
import multSongMockData from './mockUpData/mockReturnData.jsx';

//Import the CSS modules used for styling. Store the modules in (style) objects:
import './App.css'
//Step 12: Import Search Results & Mock Data from data(folder):
//import searchResults from './data/searchResults.js';
import mockData from './data/mockData.js';
import songResults from './data/searchResults.js';

//Container Component:
function App() {
  //State Hook for Presentational Component (PC) checkboxFilter:
  //checkBox will set the search filters that will be used for SearchBar:
  const [filterCheckbox, setFilterCheckbox] = useState([]);

  //Event Handler (EH) (or Event Handler Function (EHF)) for PC checkboxFilter:
  //handleCheckbox will be called in an EH Wrapper Function (handleSelect) in file: checkboxFilter.jsx to select the name[value](string) of the filter(s) selected:
  function handleCheckbox(filter) {
    setFilterCheckbox(searchMockData[filter]);
  }

  return (
    <>
      <h1>Jammming</h1>
      <CheckboxFilter handleCheckbox={handleCheckbox} />
    </>
  );
}

export default App;