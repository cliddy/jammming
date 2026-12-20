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
  //State Hooks for setting the state :
  //const [songNames, setSongNames] = useState([]);

  /*
  const entriesMockD = Object.entries(mockData);
  console.log(entriesMockD);
  */
  const idProperties = [];
  Object.groupBy(mockData, ({ id }) => idProperties.push(id));
  console.log(idProperties);
  
  /*
  Object.entries(mockData).forEach(([key, value]) => {
    propertiesArr.push(([key, value]));
  });

  console.log(propertiesArr);
  */

  /*
  //State Hook for data to search:
  const [data, setData] = useState([]);
 
  const handleData = (arrName) => {
   
  };
  */



  //Step 2: State Hook for search filters (Checkboxes = search filters) (the checkboxes will be used as search filters):
  const [filters, setFilters] = useState([]);

  //State Hook will be used with an Effect_Event Hook to get the Latest Value (LV) of filters (the Current State Array above):
  const [filtersLV, setFiltersLV] = useState([]);

  //Will be included in Checkboxes (PC):
  /*
  //Effect Hook for Effect_Event Hook:
  useEffect(() => {
    //Callback Function:
    function handle_getLV() {
      getLV();
    }
    //Add/Remove Event Listener:
    document.addEventListener('click', handle_getLV);
    return () => document.removeEventListener('click', handle_getLV);
  }, []); // <-- Effect Hooks for Effect_Event Hooks should only be set up once; therefore, the Dependency Array is an Empty Array.
  */

  /*
  const mockD_Properties = Object.entries(mockData);
  console.log(mockD_Properties);
  console.log(typeof(mockD_Properties));
  */
  
  //Redoing Event Handler Functions (EHFs) for State Hooks (12/12/26): [START] //    //    //    //    //    //    //    //    //    //    //    //
  // Event Handler Function (EHF) for EHFs that add/remove Search Filters:
  // Calls the State Setter Function returned by useState():
  // When updating the State with the State Setter Function inside a Function Component, the same Object is not modified;
  // therefore, the values from the previous Object need to be copied over when setting the next value of a state.
  // This is done with Spread Syntax (...), & in this case, prev (Parameter): 
  // Uses: mockData (Object):
  //
  const handleFilters = (filter) => {
    //const isAlreadyIncluded = filters.includes(filter); //Checks to see if filter (Parameter) is already in filters (Current State Array). isAlreadyIncluded (Constant) returns a Boolean.
    //const targFilt = document.getElementById(filter); //Retreives filter ((the element selected) (Parameter)) by its Id.
    //For testing live:
    //console.log(isAlreadyIncluded);
    
    /*
    idProperties.forEach((id) => {

    });
    //filter.find()
    */

    if (idProperties.includes(filter)) {   // (filter !== '' | filter !== 'root')
      let isAlreadyIncluded = filters.includes(filter);
      console.log(filter);
      console.log(typeof(filter));
    

    
      
      //EHF for adding Search Filters to State:
      const addFilt = () => {
        //if isAlreadyIncluded is False, the State is updated to include mockData(filter):
        //mockData(targFilt)
        //truthiness:
        //setFilters([filter]);
        /*
        if (!isAlreadyIncluded) {
          setFilters((prev) => [...prev, filter]);
          //setFilters(filter);
          }
          */
        setFilters((prev) => [...prev, filter]);
      };
      

      
      //EHF for removing Search Filters from State:
      const removeFilt = () => {
        /*
        //if isAlreadyIncluded is True (therefore; the filter is already included in the Current State Array):
        //truthiness:
        //.filter() (Method) is used on filters (Current State Array) to go through its Elements
        // and filter out the Element (filter (Parameter)) that has already been included:
        //This will be used 
        //setFilters((prev) => [...prev, removedFrom]);
        /*
        const removedFrom = filters.filter((filt) => filt !== filter);
        console.log(removedFrom);
        setFilters(removedFrom);
        */
        /*
        setFilters(filters.filter((clickedFilter) => {
          clickedFilter.id !== filter;
          }));
          */
        
        const remove = filters.filter((clickedFilt) => clickedFilt !== filter);
        console.log(remove);
        //setFilters((prev) => [...prev, remove]);
        setFilters(remove);
      };
      
      
      /*
      //For checking live:
      console.log(isAlreadyIncluded);
      
      if (isAlreadyIncluded) {
          //.filter() (Method) is used on filters (Current State Array) to go through its Elements
          // and filter out the Element (filter (Parameter)) that has already been included:
          //This will be used 
          const removedFrom = filters.filter((filt) => filt !== filter);
          //filters (Current State Array) is updated with removedFrom (Constant) as its argument:
          //setFilters((prev) => [...prev, removedFrom]);
          setFilters(removedFrom);
          }
          
          
          //For testing live:
          //console.log(isAlreadyIncluded);
          }
          
          //For testing live:
          //console.log(isAlreadyIncluded);
          */

        //const isAlreadyIncluded = filters.includes(filter);
        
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
  
  
  //const isAlreadyIncluded = filters.includes(filter); //Checks to see if filter (Parameter) is already in filters (Current State Array). isAlreadyIncluded (Constant) returns a Boolean.
  //const targFilt = document.getElementById(filter); //Retreives filter ((the element selected) (Parameter)) by its Id.
  //For testing live:
  //console.log(isAlreadyIncluded);
  //console.log(filter);
  //console.log(typeof(filter));
  
  /*
  //if/else statement: Determines whether addFilt() (EHF) or removeFilt() (EHF) is called:
  if (filters.includes(filter)) {
    //if isAlreadyIncluded is False, calls addFilt() (EHF):
    removeFilt();
    } else {
      //if isAlreadyIncluded is True, calls removeFilt() (EHF):
    addFilt();
    }
    
    };
   
   
   /*
   //Effect Hook:
   useEffect(() => {
    window.addEventListener('click', handleFilters);
    return () => window.removeEventListener('click', handleFilters);
    }); //[filters]
    */
   
   /*
   //Effect Hook:
   useEffect(() => {
    window.addEventListener('click', handleFilters);
    return () => window.removeEventListener('click', handleFilters);
    }, [filters]); //[filters]
    */
   
   //Redoing Event Handler Functions (EHFs) for State Hooks (12/12/26): [END] //    //    //    //    //    //    //    //    //    //    //    //
   
   /*
   //For testing in the browser:
   //console.log(filters);
   //console.log(setFilters);
   */
  
  /*
  //Step 14: Event Handler Function (EHF) for adding checkbox filters:
  // Calls the State Setter Function returned by useState():
  // When updating the state with the State Setter Function inside a Function Component, the same Object is not modified;
  // therefore, the values from the previous Object need to be copied over when setting the next value of a state.
  // This is done with Spread Syntax (...), & in this case, prev (Parameter): 
  // Uses: mockData (Object):
  const handleAddFilters = (filter) => {
    //const filtToSet = document.getElementsById(filter);
    //setFilters((prev) => [...prev, filtToSet]);
    setFilters((prev) => [...prev, mockData[filter]]);
    };
    */
   
   /*
   useEffect(() => {
    const selectFilt = document.getElementById('')
    });
    */
   
   /*
   // Is not working as hoped:
   //Step 35: Event Handler Function (EHF) for removing checkbox filters:
   // Similar to Step 14:
   // Uses .filter (Iterator) to create a new array containing elements from
   // filters (Current State Array) that do not equal what the user clicked on (which will be the element to remove):
   // The new array will contain the element(s) from filters (Current State Array (the original array in this case (using .filter() (Method))))
   // that pass the following test: nameOfFilter !== filter: 
   const handleRemoveFilters = (filter) => {
    //setFilters.filter((nameOfFilter) => nameOfFilter !== filter);
    setFilters(filters.filter((selectFilter) => selectFilter !== filter)); //bc filters is an Array, not an Object, after .filter((nameOfFilter) => there is no need for curly braces {}.
    };
    */
   
   /*
   // handleFilters (Arrow Function Expression (AFE)) will handle both: 
   // handleAddFilters (Arrow Function Expression (AFE)), & handleRemoveFilters (Arrow Function Expression (AFE)): 
   const handleFilters = (addFilter, removeFilter) => {
    
    };
    */
   
   /*
   //Step 35 Attempt 2:
   const handleRemoveFilters =() => {
    
    };
    */
   
   /*
   //State Hook for displaying selected checkboxes:
   const [disFilts, setDisFilts] = useState([]);  //<--Attempt 3: Trying to display selected filters.
   //For testing in the browser:
   //console.log(disFilts);
   //console.log(setDisFilts);
   
   //Event Handler Function for displaying checked checkbox filters:
   const handleAddDisplay = (key) => {  //<--Attempt 3: Trying to display selected filters.
   // .filter() (Iterator) creates a new array containing the elements from keyPropertyNames (Array) (the original array) that 
   // pass the following test: keyName === key:
   // This new Array is assigned as the value of checkedKeyNames (Constant): 
   const checkedKeyNames = keyPropertyNames.filter((keyName) => keyName !== key); //bc keyPropertyNames is an Array, not an Object, after .filter((keyName) => there is no need for curly braces {}.
   const isIncluded = disFilts.includes(key);
   if (!isIncluded) {
    setDisFilts(checkedKeyNames);
    }
    //isIncluded ? setDisFilts(disFilts.filter((keyName) => keyName !== key)) : setDisFilts((prev) => [...prev, checkedKeyNames]);
    //setDisFilts((prev) => [...prev, checkedKeyNames]);
    };
    
    
    //Step 37: Effect Hook & Event Handler Function for removing displayed checkbox filters:
    //useEffect(())
    
    const handleRemoveDisplay = (key) => {
      // .filter() (Iterator) creates a new array containing the elements from keyPropertyNames (Array) (the original array) that 
      // pass the test: keyName !== key:
      // This new Array is assigned as the value of uncheckedKeyNames (Constant): 
      const isIncluded = disFilts.includes(key);
      if (isIncluded === true) {
        const uncheckedKeyNames = keyPropertyNames.filter((keyName) => keyName !== key);
        setDisFilts((prev) => [...prev, uncheckedKeyNames]);
        setDisFilts(uncheckedKeyNames);
        setDisFilts(keyPropertyNames.filter((keyName) => keyName !== key)); //bc keyPropertyNames is an Array, not an Object, after .filter((keyName) => there is no need for curly braces {}.
        }
        
        
        //setDisFilts(disFilts.filter((keyName) => keyName !== key));
        };
        */
       
       //Combining both handleAddDisplay & handleRemoveDisplay:
       /*
       const handleDisplay = (key) => {
      const checkedKeyNames = keyPropertyNames.filter((keyName) => keyName === key); //bc keyPropertyNames is an Array, not an Object, after .filter((keyName) => there is no need for curly braces {}.
      disFilts.filter((keyName) => keyName !== key)
      if (disFilts.filter((keyName) => keyName !== key)) {

      }
      setDisFilts((prev) => [...prev, checkedKeyNames]);
      
      /*
      setDisFilts(keyPropertyNames.filter((keyName) => {
        keyName === key
        })); //bc keyPropertyNames is an Array, not an Object, after .filter((keyName) => there is no need for curly braces {}.
        
        setDisFilts((prev) => [...prev, checkedKeyNames]);
        };
        */
       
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

export default App;