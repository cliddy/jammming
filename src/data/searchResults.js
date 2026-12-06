//Step 5: Import mockData from mockData.js:
import mockData from "./mockData.js";

//Step 6: Variables using Destructured Assignment to extract properties from object: mockData:
const {songName} = mockData;
const {artistName} = mockData;
const {albumName} = mockData;
const {genreName} = mockData;

//Step 7: Array of Objects (Song Data):
const songResults = [];

//Step 9: Length of Arrays:
const song = songName.length;
const artist = artistName.length;
const album = albumName.length;
const genre = genreName.length;

//Step 8: Data for songs:
function songData() {
    for (let i = 0; i < song; i ++) {
        const seperateData = {
            song: songName[i],
            artist: artistName[i],
            album: albumName[i],
            genre: genreName[i]
        };
    //Pushes the seperated data (Objects) to songResults (Array):
    songResults.push(seperateData);
    }
}
//Step 10: For Testing in Terminal:
//songData();
//console.log(songResults);
//console.log(songName);

//Step 11: Export Default:
export default searchResults;