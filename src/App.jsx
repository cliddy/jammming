import { useState } from 'react'
import './App.css'
//Step 12: Import Search Results & Mock Data from data(folder):
//import searchResults from './data/searchResults.js';
import {mockData, keyPropertyNames} from './data/mockData.js';
import songResults from './data/searchResults.js';

//Step 21: Import Presentational Components (PC):
import Checkboxes from './data/checkboxes.jsx';

//Step 1: Main Container Component (CC) for application:
function App() {

  //Step 2: State Hook for Checkboxes (the checkboxes will be used as search filters):
  const [filters, setFilters] = useState([]);

  //Step 14: Event Handler Function (EHF) for checkbox filters:
  //Calls the State Setter Function returned by useState():
  /*When updating the state with the State Setter Function inside a Function Component, the same Object is not modified;
  therefore, the values from the previous Object need to be copied over when setting the next value of a state.
  This is done with Spread Syntax (...), & in this case, prev (Parameter): */
  const handleFilters = (filter) => {
    setFilters((prev) => [...prev, mockData[filter]]);
    //setFilters(mockData[filter]);
  };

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
      {/*Step 13 */}
      <Checkboxes handleFilters={handleFilters} handleDisplay={handleDisplay} display={disFilts} /> 
      {/*Attempt 1: Trying to display selected filters: filterBy={Object.keys(filters)} */}
      {/*Attempt 2 & 3: Trying to display selected filters: handleDisplay={handleDisplay} display={disFilts}*/}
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