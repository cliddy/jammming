//Step 15: Import State Hooks, Effect Hooks, & Effect Event Hooks from React:
import { useEffect, useEffectEvent } from 'react';

//Step 33: Import this file's styles from the appropriate CSS Module & store them in styles (Object):
import styles from '../styles/checkboxes.module.css';

//Import keyGenerator:
import keyGenerator from './keyGenerator';

//Checkboxes Presentational Componet (PC):
//Checkboxes (Presentational Component Function):
//Object Destructuring (OD) is used to extract Checkboxes' Props:
function Checkboxes({ handleFilters, displayFilters, setFiltersLV, displayFiltersLV }) {   // displayFilters

    /*
    //EffectEvent Hook:
    //Stable Callback Function:
    */

    
    //Step 17: 
    //handleFilters (Prop) expects a string as an argumnet; however, Event Handler Functions (EHFs) are automatically passed Event Objects (events).
    //Before using handlFilters (Prop), it needs to be wrapped in a new EHF (clickHandlerWrapFiltersFilters) that takes an Event Object (event) as an argument.
    //Object Destructuring (OD) will be used to extract target (Property) from event (Event Object).
    //Inside clickHandlerWrapFiltersFilters (EHF), filterId (Constant) will be set equal to target.id, making this Constant have a Data Type of string:
    //handleFilters (Prop) will be called inside clickHandlerWrapFiltersFilters (EHF) with filterId (Constant) as its argument: 
    function clickHandlerWrapFilters({ target }) { //({ target })
        const filterId = target.id;
        const filterName = target.value;

        if (filterId !== '' | filterName !== '') {
            //For testing live:
            console.log(filterId);
            console.log(typeof(filterId));
            
            //For testing live:
            console.log(filterName);
            console.log(typeof(filterName));
        }

        //filterId is used for filter (Parameter):
        handleFilters(filterId);
    }
    
    
    //Effect Hook for filters (A Current State Array): 
    useEffect(() => { //Works when using the additional Current State Array with an Effet_Event Hook, & Effect Hook;
                      //however, does not work correct by itself, can add 'blanks' ('') to filters (a Current State Array),
                      //and can 
        //Callback Function: clickHandlerWrapFilters()
        // Add/Remove Event Listeners:
        document.addEventListener('click', clickHandlerWrapFilters);
        return () => document.removeEventListener('click', clickHandlerWrapFilters);
    }, [clickHandlerWrapFilters]); //[filters]
    

    //getLV (Stable Callback Function). React updates Stable Callback Functions internally,
    //so when they run, they always receive the Latest Value (LV) (in this case the Latest Value (LV) of filters (A Current State Array)):
    //getLV uses an Effect_Event Hook:
    const getLV = useEffectEvent(() => {
        setFiltersLV(displayFilters);
    });

    /*
    //EHF for getLV (Stable Callback Function):
    function getLV() {
        getLV();
    }
    */

    //Effect Hook for Effect_Event Hook; used for filtersLV (A Current State Array):
    useEffect(() => {
        //Callback Function:
        getLV();
        // Add/Remove Event Listener:
        document.addEventListener('click', getLV);
        return () => document.removeEventListener('click', getLV);
    }, []); // <-- Effect Hooks for Effect_Event Hooks should only be set up once; therefore, the Dependency Array is an Empty Array.
    
    //document.get

    //EHF:
    const handleSubmit = (event) => {
        event.preventDefault();
    };

    //
    //console.log(displayFilters);

    //For testing live:
    console.log(`Filters Selected: ${displayFiltersLV}`);

    //JSX:
    return (
        <>
            <div>
                {/*Step 19: Form for checkboxes: */} {/* onClick={clickHandlerWrapFilters}  onClick={getLV} */} 
                <form className='inputs' onSubmit={handleSubmit} onChange={clickHandlerWrapFilters}> {/*onChange={clickHandler} onChange Attribute applies whenever there is a change to the Element it is an Attribute to */}
                    {/*Step 22: checkboxes: */}
                    <input id="songs" type="checkbox" name="cheBox" value="songNameData" ></input>
                    <label htmlFor="songs">Song Name</label>
                    <br></br>
                    <input id="artists" type="checkbox" name="cheBox" value="artistNameData" ></input>
                    <label htmlFor="artists">Artist's Name</label>
                    <br></br>
                    <input id="albums" type="checkbox" name="cheBox" value="albumNameData" ></input>
                    <label htmlFor="albums">Album Name</label>
                    <br></br>
                    <input id="genres" type="checkbox" name="cheBox" value="genreNameData"></input>
                    <label htmlFor="genres">Genre Name</label>
                    <br></br>
                    {/*Step 23: submit: */}
                    <input type="submit" value="Search"></input>
                    {/*Step 24: Display Search Filters: */}
                    <p>Using Filters:</p> {/*{idNameArr}{filterBy}{display}{arrFiltNames}*/}
                    {/*Step 34: styles (Object) is applied with the className Attribute; to access selectors (in this case <ul>), use dot notation: */}
                    <ul className={styles.ul}> {/*onChange={clickHandler} */}
                        {/*Step 32: .map() (Method) is used to render a list item for each selectedFilt (selected filter) from disFilts (Current State Array): */}
                        {displayFiltersLV.map(selectedFilt => (
                            <li key={keyGenerator()}>{selectedFilt}</li> 
                        ))}
                    </ul>
                </form>
            </div>
        </>
    );
}

//Step 20: Exports:
export default Checkboxes;

/*
//Step 16:
//Presentational Component (PC) for checkboxes:
//Uses object destructuring (OD): // removeFilters, removeDisplay 
//Step 17: 
//addFilters expects a string as an argumnet; however, Event Handlers are automatically passed Event Objects (event).
//Before using addFilters, it needs to be wrapped in a new function (clickHandler) that takes an Event Object (event) as an argument.
//Object Destructuring (OD) will be used to extract target from the Event Object (event).
//Inside clickHandler (Function), checkboxVal (Constant) will be set equal to target.value, making this Const have a data type of string:
//addFilters (Prop) will be called inside clickHandler (Function) with checkboxVal (Constant) as its argument: 
//function Checkboxes({ addFilters, removeFilters, addDisplay, removeDisplay, display, displayCurrStateFilters }) { //Attempt 2: Trying to display selected filters:{ addDisplay, display }
    /*
    function clickHandler({ target }) {
        const checkboxVal = target.value;
        //checkboxId (Constant) is set equal to target.id:
        const checkboxId = target.id;
        addFilters(checkboxVal); //Adds filters to the data being searched.
        addDisplay(checkboxVal); //Displays the checked filters that are used to search data. <--Attempt 2 & 3: Trying to display selected filters: Step 27, basically the same as Step 17.
        //removeFilters(checkboxVal); //Step 36: Removes filters from the data being searched.
            // When the Prop above is used with addFilters(checkboxVal) (Prop calling a Constant as its argument), it appears that 
            // 1.) addFilters(checkboxVal) adds an array of data from mockData (Object) to filters (Current State Array)
            // 2.) removeFilters(checkboxVal) removes the just added array from filters (Current State Array)
            // This results in filters (Current State Array) being empty.
            
            removeDisplay(checkboxVal); //Step 38: Removes unchecked filters (filters that are no longer being used to search data) from the display.
            //const filterNames = addFilters(checkboxVal);
            //filterNames;
            //arrFiltNames.push(filterNames);
            //console.log(checkboxVal);
            //filterBy;
            //filterBy(checkboxVal);
    }
    
    
    // useEffect(() => {
    //     const checkedbox = (filt) => {
    //         const inputId = document.getElementById(filt);
            
    //     }
    // });
    
    

    
    // function handleUnchecked({ target }) {
    //     const checkboxVal = target.value;
    //     removeFilters(checkboxVal);
    // }
    
    
    
    //Step 31:
    //const [nameArr, setNameArr] = useState([]);

    //const arrFiltNames = [];
    

    
    //Step 25: Same as function from Step 17, but for filterBy:
    // function displayFilters() {
    //     //const checkboxVal = target.value;
    //     //handle(checkboxVal);
    //     console.log(filterBy);
    // }
    

    
    //Step 28: Get element's id & display it as a selected filter:
    // function selectedFilters({ target }) {
       
    // }
    

    
    //Step 29:
    // const idNameArr = [];
   
    //Step 28: 
    // function idDisplay({ target }) {
    //     const idName = target.id;
    //     idNameArr.push(idName);
    // }
    

    
    //Step 30: Runs clickHandler (Function) & idDisplay (Function):
    //Allows for one function (runFunctions) to be the value of onClick (Attribute) for the form (Element):
    // function runFunctions() {
    //     clickHandler();
    //     idDisplay();
    // }
    

    
    //Step 18: JSX:
    //For comments within JSX: {/* *,/} <-- A comma (,) has been added between pound (*) & slash (/) for the comment's Closing Element. This allows for lines 7 through 143 to be commented out in one comment. 
    return (
        <>
            {/*Step 19: Form for checkboxes: *,/}
            <form onClick={clickHandler}> {/*onChange={clickHandler} *,/}
                {/*Step 22: checkboxes: *,/}
                <input id="song" type="checkbox" name="cheBox" value="songName"></input>
                <label htmlFor="song">Song Name</label>
                <br></br>
                <input id="artist" type="checkbox" name="cheBox" value="artistName"></input>
                <label htmlFor="artist">Artist's Name</label>
                <br></br>
                <input id="album" type="checkbox" name="cheBox" value="albumName"></input>
                <label htmlFor="album">Album Name</label>
                <br></br>
                <input id="genre" type="checkbox" name="cheBox" value="genreName"></input>
                <label htmlFor="genre">Genre Name</label>
                <br></br>
                {/*Step 23: submit: *,/}
                <input type="submit" value="Search"></input>
                {/*Step 24: Display Search Filters: *,/}
                <p>Using Filters:</p> {/*{idNameArr}{filterBy}{display}{arrFiltNames}*,/}
                {/*Step 34: styles (Object) is applied with the className Attribute; to access selectors (in this case <ul>), use dot notation: *,/}
                <ul className={styles.ul}> {/*onChange={clickHandler} *,/}
                    {/*Step 32: .map() (Method) is used to render a list item for each selectedFilt (selected filter) from disFilts (Current State Array): *,/}
                    {display.map(selectedFilt => (
                        <li key={selectedFilt}>{selectedFilt}</li>
                    ))}
                </ul>
                {/*Step 38: Display filters (Current State): *,/}
                <p>filters (Current State):</p> {/*{idNameArr}{filterBy}{display}{arrFiltNames}*,/}
                {/*Step 39: styles (Object) is applied with the className Attribute; to access selectors (in this case <ul>), use dot notation: *,/}
                <ul className={styles.ul}> {/*onChange={clickHandler} *,/}
                    {/*Step 40: .map() (Method) is used to render a list item for each element from filters (Current State Array): *,/}
                    {displayCurrStateFilters.map(index => (
                        <li key={index}>{index}</li>
                    ))}
                </ul>
            </form>
        </>
    );
}
*/
