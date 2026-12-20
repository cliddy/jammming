//Import State Hooks, Effect Hooks, & Effect Event Hooks from React:
import { useState, useEffect, useEffectEvent } from 'react'
import './App.css'
//Step 12: Import Search Results & Mock Data from data(folder):
//mockData (an Array of Objects):
import mockData from './data/mockData.js';
//Import searchResults from './data/searchResults.js';
//import songResults from './data/searchResults.js';

//Step 21: Import Presentational Components (PC):
import Checkboxes from './data/checkboxes.jsx';

//Step 1: Main Container Component (CC) for application:
function App() {
  //Grouping id Properties from mockData (Object) to idProperties (Array):
  const idProperties = [];
  Object.groupBy(mockData, ({ id }) => idProperties.push(id));
  console.log(idProperties);

  //Step 2: State Hook for search filters (Checkboxes = search filters) (the checkboxes will 
  // be used as search filters):
  const [filters, setFilters] = useState([]);

  // State Hook will be used with an Effect_Event Hook to get the Latest Value (LV) of filters 
  // (the Current State Array above):
  const [filtersLV, setFiltersLV] = useState([]);
  
  // Redoing Event Handler Functions (EHFs) for State Hooks (12/12/26): [START] //    //    //    //    //    //    //    //    //    //    //    //
  // handleFilters() (EHF) for 2 EHFs that Add/Remove Search Filters respectively:
  const handleFilters = (filter) => {
    //if-Statement:
    //If idProperties (Array) includes filter (Parameter (selected)) handleFilters() (EHF)
    //continues, if this filter (Parameter) is not included in idProperties (Array), the function
    //goes no further:
    if (idProperties.includes(filter)) {
      //isAlreadyIncluded (Constant) returns a Boolean, &
      //checks to see if filter (Parameter) is already in filters (Current State Array):
      let isAlreadyIncluded = filters.includes(filter);
      console.log(filter);
      console.log(typeof(filter));
    
      //EHF for adding Search Filters to State:
      const addFilt = () => {
        // Calls the State Setter Function returned by useState():
        // When updating the State with the State Setter Function inside a Function Component, the same Object 
        // is not modified; therefore, the values from the previous Object need to be copied over when setting
        // the next value of a state:
        // This is done with Spread Syntax (...), & in this case, prev (Parameter):
        setFilters((prev) => [...prev, filter]);
      };
      
      //EHF for removing Search Filters from State:
      const removeFilt = () => {
        //.filter() (Method) is used to filter filters (A Current State Array); removes
        //unchecked a filter when its corresponding checkbox is unclicked:
        const remove = filters.filter((clickedFilt) => clickedFilt !== filter);
        console.log(remove);
        //Calls the State Setter Function to update the Current State:
        setFilters(remove);
      };
        
      //if/else statement: Determines whether addFilt() (EHF) or removeFilt() (EHF) is called:
      if (!isAlreadyIncluded) {
        //if isAlreadyIncluded is False, calls addFilt() (EHF):
        addFilt();
      } else {
        //if isAlreadyIncluded is True, calls removeFilt() (EHF):
        removeFilt();
      }
    }
  };

  //For live testing:
  console.log(filters);
  console.log(typeof(filters));
  console.log(filtersLV);
  console.log(typeof(filtersLV));
  
  //JSX:
  return (
    <>
      <h1>Jammming</h1>
      {/*Step 13 */}
      <Checkboxes handleFilters={handleFilters} displayFilters={filters} setFiltersLV={setFiltersLV} displayFiltersLV={filtersLV} /> 
      {/* addFilters={handleAddFilters} removeFilters={handleRemoveFilters} addDisplay={handleAddDisplay} removeDisplay={handleRemoveDisplay} display={disFilts} displayCurrStateFilters={filters} */}
      {/* removeFilters={handleRemoveFilters} removeDisplay={handleRemoveDisplay} */}
    </>
  );
}

//Default Export:
export default App;