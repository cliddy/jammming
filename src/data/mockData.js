//Import Id Generator (Function):
//import generateId from "./generateId";

//Step 4: Mock Data (for testing before adding in the API): 
//mockData (Object):
/*
const mockData = {
        songName: ['sN1', 'sN2', 'sN3', 'sN4', 'sN5', 'sN6', 'sN7', 'sN8'], //Names of songs
    artistName: ['artN1', 'artN2', 'artN3', 'artN4', 'artN5', 'artN6', 'artN7', 'artN8'], //Names of artitsts
    albumName: ['albN1', 'albN2', 'albN3', 'albN4', 'albN5', 'albN6', 'albN7', 'albN8'], //The different albums by name
    genreName: ['Rock', 'Rap', 'Jazz', 'Pop', 'Blues', 'Classical', 'Alternative', 'Country'] //The different genres by name
};
*/

//Aternate Step 4: Mock Data (for testing before adding in the API): 
//mockData (an Object of Objects that have their own Properties). Objects within mockData (Object) each have 2 sets of key/value pairs (Properties):
const mockData = [ //typeof is saying mockData is an Object, not an Array of Objects.
    {
        id: 'songs', //Array id
        songNameData: ['sN1', 'sN2', 'sN3', 'sN4', 'sN5', 'sN6', 'sN7', 'sN8']
    },
    
    { 
        id: 'artists', //Array id
        artistNameData: ['artN1', 'artN2', 'artN3', 'artN4', 'artN5', 'artN6', 'artN7', 'artN8']
    },
    
    { 
        id: 'albums', //Array id
        albumNameData: ['albN1', 'albN2', 'albN3', 'albN4', 'albN5', 'albN6', 'albN7', 'albN8']
    },
    
    { 
        id: 'genres', //Array id
        genreNameData: ['Rock', 'Rap', 'Jazz', 'Pop', 'Blues', 'Classical', 'Alternative', 'Country']
    }
];

//Array for mockData's (Obect) Properties' (songData, artistData, albumData, genreData) Properties (names, id):
const mockDatasProperties = [];
const mockDatasPropertiesProperties = [];

//
//mockDatasProperties.push(Object.entries(mockData));



//.forEach() (Iteration Method (Iterator)) will push mockData's Properties Names with Object.keys (Object Class Method) to keyPropertyNames (Array):
//[Interation Method (Iterator)]: A built-in JS Array Method.
/*
Object.entries(mockData).forEach(pair => {
    mockDatasProperties.push(pair);
});
*/
/*
Object.entries(mockDatasProperties).forEach(propertiesOfProperty => {
    mockDatasPropertiesProperties.push(propertiesOfProperty);
    });
    */
   
//
/*
mockDatasProperties.forEach(property => {
    mockDatasPropertiesProperties.push(Object.entries(property));
});
*/
   
   
//For testing in the terminal:
//console.log(mockData);
//console.log(mockData);

// console.log(mockData.songData);
// console.log(mockData.songData.id);


//console.log(mockDatasProperties);

//console.log(mockDatasProperties);
//console.log(mockDatasPropertiesProperties);
//console.log(Object.entries((mockData.songData)));

//Export mockData as a Default:
export default mockData;


/*
//Attempt 3: Trying to display selected filters:
//Array of mockData's String-Keyed Property Names:
const keyPropertyNames = [];


//Attempt 3: Trying to display selected filters:
//.forEach() (Iteration Method (Iterator)) will push mockData's Key Property Names with Object.keys (Object Class Method) to keyPropertyNames (Array):
//[Interation Method (Iterator)]: A built-in JS Array Method.
for (let i = 0; i < mockData.length; i ++) {
    Object.keys(mockData[i]).forEach(keyName => {
        keyPropertyNames.push(keyName);
    });
}


//Attempt 3: Trying to display selected filters:
//.forEach() (Iteration Method (Iterator)) will push mockData's Key Property Names with Object.keys (Object Class Method) to keyPropertyNames (Array):
//[Interation Method (Iterator)]: A built-in JS Array Method.
Object.keys(mockData).forEach(keyName => {
    keyPropertyNames.push(keyName);
});

//For testing in the terminal:
//console.log(Object.keys(mockData[0]));
console.log(Object.keys(mockData));
console.log(keyPropertyNames);
*/