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
//Imports from file: mockData.js: 1.) mockData (Object), 2.) keyPropertyNames (Array of mockData's String-Keyed Property Names):
import {mockData, keyPropertyNames} from './data/mockData.js';
import songResults from './data/searchResults.js';

//Container Component:
function App() {
  //State Hook for Presentational Component (PC) checkboxFilter:
  //checkBox will set the search filters that will be used for SearchBar:
  const [filterCheckbox, setFilterCheckbox] = useState([]);

  //Step 2: State Hook for Checkboxes (the checkboxes will be used as search filters):
  const [filters, setFilters] = useState([]);
  //For testing in the browser:
  //console.log(filters);
  //console.log(setFilters);

  //Step 14: Event Handler Function (EHF) for adding checkbox filters:
  //Calls the State Setter Function returned by useState():
  /*When updating the state with the State Setter Function inside a Function Component, the same Object is not modified;
  therefore, the values from the previous Object need to be copied over when setting the next value of a state.
  This is done with Spread Syntax (...), & in this case, prev (Parameter): */
  const handleAddFilters = (filter) => {
    //const filtToSet = document.getElementsById(filter);
    //setFilters((prev) => [...prev, filtToSet]);
    setFilters((prev) => [...prev, mockData[filter]]);
  };

  /*
  useEffect(() => {
    const selectFilt = document.getElementById('')
  });
  */

  /*
  const handelRemoveFilters = (filter) => {

  };
  */

  /*
  // EHF 
  function checkedBox({ target }) {
    target.
  }
  */

  /*
  const handleAddFilters = (filter) => {
    setFilters((prev) => {
      if (prev !== mockData[filter]) {
        [...prev, mockData[filter]]
      }
    });
  };
  */
    
      //[...prev, mockData[filter]]);
    //setFilters(mockData[filter]);

  

  
  //Step 35: Event Handler Function (EHF) for removing checkbox filters:
  //Similar to Step 14:
  /*Uses .filter (Iterator) to create a new array containing elements from
  filters (Current State Array) that do not equal what the user clicked on (which will be the element to remove):
  The new array will contain the element(s) from filters (Current State Array (the original array in this case (using .filter() (Method))))
  that pass the following test: nameOfFilter !== filter: */
  const handleRemoveFilters = (filter) => {
    //setFilters.filter((nameOfFilter) => nameOfFilter !== filter);
    setFilters(filters.filter((selectFilter) => selectFilter !== filter)); //bc filters is an Array, not an Object, after .filter((nameOfFilter) => there is no need for curly braces {}.
  };
  
  

  /*
  //Attempt 2: Trying to display selected filters:
  //Step 25: State Hook for displaying selected checkboxes:
  const [disFilts, setDisFilts] = useState([]);

  //Attempt 2: Trying to display selected filters:
  //Step 26: Event Handler Function for displaying checkbox filters:
  const handleAddDisplay = (filter) => {
    setDisFilts((prev) => [Object.keys(mockData[filter]), ...prev]);
  };
  */
  
  //Attempt 3: Trying to display selected filters:
  //State Hook for displaying selected checkboxes:
  const [disFilts, setDisFilts] = useState([]);
  //For testing in the browser:
  //console.log(disFilts);
  //console.log(setDisFilts);

  //Attempt 3: Trying to display selected filters:
  //Event Handler Function for displaying checked checkbox filters:
  const handleAddDisplay = (key) => {
    /*.filter() (Iterator) creates a new array containing the elements from keyPropertyNames (Array) (the original array) that 
    pass the test: keyName === key:
    This new Array is assigned as the value of checkedKeyNames (Constant): */
    const checkedKeyNames = keyPropertyNames.filter((keyName) => keyName === key); //bc keyPropertyNames is an Array, not an Object, after .filter((keyName) => there is no need for curly braces {}.
    setDisFilts((prev) => [...prev, checkedKeyNames]);
    /*
     setDisFilts((prev) => {
      if (prev.includes(checkedKeyNames[key])) {
        return [...prev];
      } else {
        return [...prev, checkedKeyNames];
      }
    });
    */
  };


  //Step 37: Effect Hook & Event Handler Function for removing displayed checkbox filters:
  //useEffect(())
  
  const handleRemoveDisplay = (key) => {
    /*.filter() (Iterator) creates a new array containing the elements from keyPropertyNames (Array) (the original array) that 
    pass the test: keyName !== key:
    This new Array is assigned as the value of uncheckedKeyNames (Constant): */
    const isIncluded = disFilts.includes(key);
    if (isIncluded === true) {
      const uncheckedKeyNames = keyPropertyNames.filter((keyName) => keyName !== key);
      setDisFilts((prev) => [...prev, uncheckedKeyNames]);
      //setDisFilts(keyPropertyNames.filter((keyName) => keyName !== key)); //bc keyPropertyNames is an Array, not an Object, after .filter((keyName) => there is no need for curly braces {}.
    }
  };
  
  

  return (
    <>
      <h1>Jammming</h1>
      {/*Step 13 */}
      <Checkboxes addFilters={handleAddFilters} removeFilters={handleRemoveFilters} addDisplay={handleAddDisplay} removeDisplay={handleRemoveDisplay} display={disFilts} /> {/* removeFilters={handleRemoveFilters}, removeDisplay={handleRemoveDisplay} */}
      {/*Attempt 1: Trying to display selected filters: filterBy={Object.keys(filters)} */}
      {/*Attempt 2 & 3: Trying to display selected filters: addDisplay={handleAddDisplay} display={disFilts}*/}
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