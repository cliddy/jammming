//Import searchMockData:
import searchMockData from './mockSearchData.jsx';

/*
const searchMockData = {
    songNames: ['sN1', 'sN2', 'sN3', 'sN4', 'sN5', 'sN6', 'sN7', 'sN8'], //Names of songs
    artistNames: ['artN1', 'artN2', 'artN3', 'artN4', 'artN5', 'artN6', 'artN7', 'artN8'], //Names of artitsts
    albumNames: ['albN1', 'albN2', 'albN3', 'albN4', 'albN5', 'albN6', 'albN7', 'albN8'], //The different albums by name
    genreNames: ['Rock', 'Rap', 'Jazz', 'Pop', 'Blues', 'Classical', 'Alternative', 'Country'] //The different genres by name
};
*/

//const songNames = ['sN1', 'sN2', 'sN3', 'sN4', 'sN5', 'sN6', 'sN7', 'sN8']; //Names of songs
//const artistNames = ['artN1', 'artN2', 'artN3', 'artN4', 'artN5', 'artN6', 'artN7', 'artN8']; //Names of artitsts
//const albumNames = ['albN1', 'albN2', 'albN3', 'albN4', 'albN5', 'albN6', 'albN7', 'albN8']; //The different albums by name
//const genreNames = ['Rock', 'Rap', 'Jazz', 'Pop', 'Blues', 'Classical', 'Alternative', 'Country']; //The different genres by name

//Returns a Random Letter/Number:
const randLetter = () => {
    const dataArr = [searchMockData.songNames, searchMockData.artistNames, searchMockData.albumNames, searchMockData.genreNames];
    const toMap = dataArr.map((index) => index[Math.floor(Math.random() * 8)]);
    console.log(toMap);
    return toMap; 
};

const multSongMockData = () => {
    const songData = [];
    for (let i = 0; i < 10; i ++) {
        songData.push(randLetter()); //<-- 10 songs each having a songName, artistName, and albumName.
    }
    //console.log(songData); <--Not needed, can see this with the return statement.
    return songData; 
};

//multSongMockData();

export default multSongMockData;