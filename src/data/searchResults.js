//Step 5: Import mockData (Object):
import mockData from "./mockData.js";

//Step 6: Variables using Destructured Assignment to extract properties from object: mockData:
//This step (Step 6) is causing issues due to: "const prevents reassigning the binding, not mutating the object itself" <--From AI overview, source from AI: David Walsh Blog.
/*
const {songName} = mockData;
const {artistName} = mockData;
const {albumName} = mockData;
const {genreName} = mockData;
*/
//delete mockData.alias; <--Not Needed/Incorrect Usage.

//Testing in the terminal:
//console.log(mockData);

//On this part (12/20/26 3_10AM):

//const partialKey = "names_";

//Grouping name Properties from mockData (Object) to dataProperties (Array):
const dataProperties = [];
Object.groupBy(mockData, ({ data }) => dataProperties.push(data));
//console.log(dataProperties);

/*
const dataArrShift = dataProperties.shift();
console.log(dataArrShift);
*/

/*
dataProperties.forEach((elem) => {

});
*/

//Individual Data Arrays (Arrays for each Object's data Properties):
const songNames = dataProperties[0];
const artistNames = dataProperties[1];
const albumNames = dataProperties[2];
const genreNames = dataProperties[3];

//For testing in the terminal:
//console.log(songNames);

/*
const nameKeyProperties = [];
for (const [key, value] of dataProperties) {
    nameKeyProperties.push(`${key}: ${value}`);
}
console.log(nameKeyProperties);
*/
/*
const partialKey = "name_";

const filteredNames = Object.fromEntries(
    Object.entries(mockData).filter(([key]) => key.includes(partialKey))
);

console.log(filteredNames);
*/

//New Step 6: Assigning mockData's (Object) properties to constants:
//const songs = mockData[0].songNameData;
// const artists = mockData.artistNames;
// const albums = mockData.albumNames;
// const genres = mockData.genreNames;

//console.log(songs);

/*
//Alternative New Step 6: Assigning mockData (Object) properties to constants:
const songs = keyPropertyNames[0];
const artists = keyPropertyNames[1];
const albums = keyPropertyNames[2];
const genres = keyPropertyNames[3];
//Outputs: Key Properties of mockData when the Constants above are logged to the console.
*/

//Step 7: Array of Objects (Song Data):
const songResults = [];


//Step 9: Length of Arrays:
const songArrLen = songNames.length;
const artistArrLen = artistNames.length;
const albumArrLen = albumNames.length;
const genreArrLen = genreNames.length;


/*
//Alternative Step 9: Length of Arrays:
const songArrLen = keyPropertyNames[0].length;
const artistArrLen = keyPropertyNames[1].length;
const albumArrLen = keyPropertyNames[2].length;
const genreArrLen = keyPropertyNames[3].length;
//Outputs: Key Property Names by letter: 
//Ex: 's' 'o' 'n' 'g' 'N' 'a' 'm' 'e'
*/

//Step 8: Data for songs:
function songData() { //With Alternative Steps 6 & 9: songData() (Function) outputs an Array of the Key Properties of mockData (Object):
    for (let i = 0; i < songArrLen; i ++) {
        const seperateData = {
            song: songNames[i],
            artist: artistNames[i],
            album: albumNames[i],
            genre: genreNames[i]
        };
    //Pushes the seperated data (Objects) to songResults (Array):
    songResults.push(seperateData);
    }
}
//Step 10.1: Calling songData() (Function):
songData();

//Step 10: For Testing in Terminal:
console.log(songResults);

/*
console.log(songs);
console.log(artists);
console.log(albums);
console.log(genres);
*/

//console.log(songArrLen);



//Step 11: Export Default:
export default songResults;