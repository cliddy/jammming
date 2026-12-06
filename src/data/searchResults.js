//Step 5: Import mockData from mockData.jsx:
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

//Step 8: Data (songName, artistName, albumName, & genreName) for songs:
function songData() {
    for (let i = 0; i < song; i ++) {
        const seperateData = {
            song: songName[i],
            artist: artistName[i],
            album: albumName[i],
            genre: genreName[i]
        };
    songResults.push(seperateData);
    }
}
//For Testing in Terminal:
//songData();
//console.log(songResults);
//console.log(songName);

//Export Default:
export default searchResults;