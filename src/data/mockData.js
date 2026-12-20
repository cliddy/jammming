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
//mockData (an Object of Objects that have their own Properties). Objects within mockData (Object) each 
//have 2 sets of key/value pairs (Properties):
const mockData = [ //typeof is saying mockData is an Object, not an Array of Objects.
    {
        id: 'songs', //Array id
        songNameData: ['sN1', 'sN2', 'sN3', 'sN4', 'sN5', 'sN6', 'sN7', 'sN8'] //Song Names
    },
    
    { 
        id: 'artists', //Array id
        artistNameData: ['artN1', 'artN2', 'artN3', 'artN4', 'artN5', 'artN6', 'artN7', 'artN8'] //Artist Names
    },
    
    { 
        id: 'albums', //Array id
        albumNameData: ['albN1', 'albN2', 'albN3', 'albN4', 'albN5', 'albN6', 'albN7', 'albN8'] //Album Names
    },
    
    { 
        id: 'genres', //Array id
        genreNameData: ['Rock', 'Rap', 'Jazz', 'Pop', 'Blues', 'Classical', 'Alternative', 'Country'] //Genre Names
    }
];


//For testing in the terminal:
//console.log(mockData);
//console.log(mockData);
//console.log(mockData.songData);
//console.log(mockData.songData.id);
//console.log(mockDatasProperties);
//console.log(mockDatasProperties);
//console.log(mockDatasPropertiesProperties);
//console.log(Object.entries((mockData.songData)));


//Default Export:
export default mockData;