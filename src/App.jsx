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
import {mockData, keyPropertyNames} from './data/mockData.js';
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

  /*
  //Attempt 2: Trying to display selected filters:
  //Step 25: State Hook for displaying selected checkboxes:
  const [disFilts, setDisFilts] = useState([]);

  //Attempt 2: Trying to display selected filters:
  //Step 26: Event Handler Function for displaying checkbox filters:
  const handleDisplay = (filter) => {
    setDisFilts((prev) => [Object.keys(mockData[filter]), ...prev]);
  };
  */
  
  //Attempt 3: Trying to display selected filters:
  //State Hook for displaying selected checkboxes:
  const [disFilts, setDisFilts] = useState([]);

  //Attempt 3: Trying to display selected filters:
  //Event Handler Function for displaying checkbox filters:
  const handleDisplay = (key) => {
    /*.filter (Iterator) creates a new array containing the elements from keyPropertyNames (Array) (the original array) that 
    pass the test: keyName === key:
    This new Array is assigned as the value of selectKeyNames (Constant): */
    const selectKeyNames = keyPropertyNames.filter((keyName) => keyName === key);
    setDisFilts((prev) => [...prev, selectKeyNames]);
  };
  

  return (
    <>
      <h1>Jammming</h1>
      <CheckboxFilter handleCheckbox={handleCheckbox} />
    </>
  );
}

/*
//Attempt 2: Trying to display selected filters:
Displays the Index Number of the Index as the Object's Key for mockData's (Object) Properties in disFilts (Current State (Array)): 
Ex: 01234567
*length of mockData's Properties (Arrays) is 8.
*/

export default App;