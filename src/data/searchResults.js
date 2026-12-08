//Step 5: Import mockData from mockData.js:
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

//New Step 6: Assigning mockData (Object) properties to constants:
const songs = mockData.songName;
const artists = mockData.artistName;
const albums = mockData.albumName;
const genres = mockData.genreName;

//Step 7: Array of Objects (Song Data):
const songResults = [];

//Step 9: Length of Arrays:
const songArrLen = mockData.songName.length;
const artistArrLen = mockData.artistName.length;
const albumArrLen = mockData.albumName.length;
const genreArrLen = mockData.genreName.length;

//Step 8: Data for songs:
function songData() {
    for (let i = 0; i < songArrLen; i ++) {
        const seperateData = {
            song: songs[i],
            artist: artists[i],
            album: albums[i],
            genre: genres[i]
        };
    //Pushes the seperated data (Objects) to songResults (Array):
    songResults.push(seperateData);
    }
}
//Step 10.1: Calling songData() (Function):
songData();

//Step 10: For Testing in Terminal:
//songData();
console.log(songs);
console.log(songArrLen);
console.log(songResults);
//console.log(songName);

//Step 11: Export Default:
export default songResults;