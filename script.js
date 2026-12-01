console.log("javaScript initialized");



async function getsongs() {
    let a = await fetch("http://127.0.0.1:3000/songs/")
    let respons = await a.text()


    let div = document.createElement("div");
    div.innerHTML = respons;
    let as = div.getElementsByTagName(a);
    

    let songs = [];

    for (let index = 0; index < as.length; index++) {
        const element = as[index];
        if (element.href.endsWith(".mp3")) {
            songs.push(element.href.split("/song/")[1])
        }
    }


    return songs;




}

async function main() {

    // get all songs for sarver
    let songs = await getsongs();
    console.log(songs);


    // song loding on playlist
    let song_list = document.querySelector(".playlist").getElementsByTagName("ul")[0];

    for (const song of songs) {

        song_list.innerHTML = song_list.innerHTML + `<li> ${song.replace("%20   "," ")} </li>`;
    }



    // geting controls
    let play_button = document.getElementsByClassName("play-pause");
    let previous = document.getElementsByClassName("previous");
    let next = document.getElementsByClassName("next");
    console.log(play_button);


    // play song

    // play_button.addEventListener("click", () => {
    //     var audio = new Audio(songs[0]);
    //     audio.play();
    // })



    // audio.addEventListener("loadeddata", ()=>{

    //     console.log(audio.duration , audio.currentSrc);

    // });

}


main()
