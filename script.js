console.log("javaScript initialized");



async function getsongs() {
    let a = await fetch("http://127.0.0.1:3000/songs/")
    let respons = await a.text()


    let div = document.createElement("div");
    div.innerHTML = respons;
    let as = div.getElementsByTagName("a");




    let songs = [];

    for (let index = 0; index < as.length; index++) {
        const element = as[index];
        if (element.href.endsWith(".mp3")) {
            songs.push(element.href.split("songs%5")[1])
        }
    }


    return songs;




}

async function main() {

    // get all songs for sarver
    let songs = await getsongs();
    console.log("songs :", songs);


    // song loding on playlist
    let song_list = document.querySelector(".playlist").getElementsByTagName("ul")[0];

    for (const song of songs) {

        // song_list.innerHTML = song_list.innerHTML + `<li> ${song.replaceAll("-"," ").replaceAll(".mp3","")} </li>`;

        let name = "";
        if (song.includes("%20")) {

            name = song.replaceAll("%20", " ").replaceAll(".mp3", "");
        }
        else if (song.includes("-")) {

            name = song.replaceAll("-", " ").replaceAll(".mp3", "");
        }

        let card = `<li><div class="item"><div class= "song boder"><img src="asstes/music.svg" alt=""> <div class="song-info"><div class="name">${name}</div><div class="artiest">Udit Narayan,Alka Yagnik</div></div></div><div class="list-play boder "><img class ="play-img" src="asstes/play.svg" alt=""></div></div></li>` ;

        song_list.innerHTML = song_list.innerHTML + card ;
    }




    // geting controls
    let play_button = document.getElementsByClassName("play-pause");
    let previous = document.getElementsByClassName("previous");
    let next = document.getElementsByClassName("next");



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
