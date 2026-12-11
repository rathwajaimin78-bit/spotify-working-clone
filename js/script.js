console.log("javaScript initialized");


let current_song = new Audio();
let songs;
let current_folder;


// geting controls
let play_button = document.getElementById("play-pause");
let previous = document.getElementById("previous");
let next = document.getElementById("next");



let play_img = play_button.firstElementChild


async function getsongs(folder) {
    current_folder = folder.trim();

    let link = (`http://127.0.0.1:3000/songs/${current_folder}/`)


    let a = await fetch(link)
    let respons = await a.text()


    let div = document.createElement("div");
    div.innerHTML = respons;
    let as = div.getElementsByTagName("a");




    songs = [];

    for (let index = 0; index < as.length; index++) {
        const element = as[index];
        if (element.href.endsWith(".mp3")) {


            songs.push(element.href.split(`${current_folder}%5`)[1].replace("C", ""))
        }
    }




    // song loding on playlist
    let song_list = document.querySelector(".playlist").getElementsByTagName("ul")[0];
    song_list.innerHTML = ""

    for (const song of songs) {



        let name = "";
        if (song.includes("%20")) {

            name = song.replaceAll("%20", " ").replaceAll(".mp3", "");
        }
        else if (song.includes("-")) {

            name = song.replaceAll(".mp3", "");
        }

        let card = `<li><div class="item"><div class= "song boder"><img src="asstes/music.svg" alt=""> <div class="song-info"><div class="name">${name}</div><div class="artiest">song</div></div></div><div class="list-play boder "><img class ="play-img" src="asstes/play.svg" alt="play"></div></div></li>`;

        song_list.innerHTML = song_list.innerHTML + card;




    }


    // adding event listener to list song
    Array.from(document.querySelector(".playlist").getElementsByTagName("li")).forEach(e => {

        e.addEventListener("click", element => {

            let music = (e.getElementsByTagName("div")[0].getElementsByTagName("div")[0].getElementsByTagName("div")[0].firstElementChild.innerHTML)



            play_music(music);
        })

    })

    return songs

}


async function play_music(Track, pause = false) {

    let track = Track.replace(".mp3", "");
    current_song.src = `songs/${current_folder}/` + track + ".mp3";



    if (!pause) {
        play_img.src = "asstes/pause.svg";
        current_song.play()

    }




    document.getElementById("playing_song_name").innerHTML = `${decodeURI(track).replaceAll(".mp3", "")}`;
    document.getElementById("time").innerHTML = "00:00 / 00:00";





}



function secondsTotimrformat(seconds) {
    if (isNaN(seconds) || seconds < 0) {
        return "00:00";
    }
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);

    const formattedMinutes = String(minutes).padStart(2, '0');
    const formattedSeconds = String(remainingSeconds).padStart(2, '0');

    return `${formattedMinutes} : ${formattedSeconds}`;

}


async function display_albums() {

    let a = await fetch(`http://127.0.0.1:3000/songs/`)
    let respons = await a.text();
    let div = document.createElement("div");
    div.innerHTML = respons;
    let anchors = div.getElementsByTagName("a")

    let array = Array.from(anchors);
    for (let index = 0; index < array.length; index++) {
        const e = array[index];


        if (e.href.includes("%5Csongs%5C") && !e.href.includes(".htaccess")) {
            let folder
            folder = e.href.split("%5Csongs%5C")[1].replaceAll("/", "");




            //get metadata form folder
            let a = await fetch(`http://127.0.0.1:3000/songs/${folder}/info.json`)
            let respons = await a.json();

            // make albums cards

            let card = `<div data-folder="${folder} "class="song_card boder"><img src="/songs/${folder}/img.jpg" alt=""><div class="play"><img src="asstes/play.svg" alt=""></div><div class="info"><h3 class="song_name">${respons.title}</h3><h5 class="artiest_name">${respons.description}</h5></div></div>`

            document.getElementsByClassName("list")[0].innerHTML = document.getElementsByClassName("list")[0].innerHTML + card;

        }
    }


    //loade playlist
    Array.from(document.getElementsByClassName("song_card")).forEach(e => {
        e.addEventListener("click", async item => {


            songs = await getsongs(`${item.currentTarget.dataset.folder}`);



        })

    })




}

async function main() {



    // get all songs for sarver
    await getsongs("play_list");





    play_music(songs[0], true);



    //display albums
    display_albums()






    play_button.addEventListener("click", () => {
        if (current_song.paused) {
            current_song.play()
            play_img.src = "asstes/pause.svg";
        }
        else {
            current_song.pause()
            play_img.src = "asstes/play-button.svg";
        }
    })

    // time update event
    current_song.addEventListener("timeupdate", () => {

        document.getElementById("time").innerHTML = `${secondsTotimrformat(current_song.currentTime)} / ${secondsTotimrformat(current_song.duration)}`;


        document.querySelector(".circle").style.left = (current_song.currentTime / current_song.duration) * 100 + "%";



    })



    // adding seekbar functionality 
    document.querySelector(".seek-bar").addEventListener("click", e => {

        let progress = ((e.offsetX / e.target.getBoundingClientRect().width) * 100);
        document.querySelector(".circle").style.left = progress + "%";
        current_song.currentTime = ((current_song.duration) * progress) / 100


    })




    document.getElementById("list-open").addEventListener("click", () => {

        document.querySelector(".left").style.left = "0%";

    })


    document.getElementById("list-close").addEventListener("click", () => {

        document.querySelector(".left").style.left = "-100%";

    })
    // muted and unmuted 
    document.getElementById("sound").addEventListener("click", () => {

        let current_volume = current_song.volume;


        if (current_volume != 0) {
            document.getElementById("sound").getElementsByTagName("img")[0].src = "asstes/muted.svg";
            current_song.volume = 0;
            document.getElementById("soundbar").value = 0;
        } else {
            document.getElementById("sound").getElementsByTagName("img")[0].src = "asstes/sound.svg";
            current_song.volume = 1;
            document.getElementById("soundbar").value = 50;

        }

    })



    document.getElementById("previous").addEventListener("click", () => {

        console.log("previous");

        let index = songs.indexOf(current_song.src.split("/").slice(-1)[0])


        if ((index - 1) >= 0) {

            play_music(songs[(index - 1)])



        }



    })



    document.getElementById("next").addEventListener("click", () => {

        console.log("next");


        let index = songs.indexOf(current_song.src.split("/").slice(-1)[0]);




        if ((index + 1) < songs.length) {

            play_music(songs[(index + 1)])

        }

    })



    if (screen.width < 780) {
        document.getElementById("search").outerHTML = ""
        document.getElementById("home-icone").src = "asstes/search-icon.svg"


    }

    document.getElementById("soundbar").addEventListener("change", (e) => {
        console.log("setting volume :", e.target.value, "%");
        current_song.volume = (e.target.value) / 100
        if (current_song.volume > 0) {
            document.getElementById("sound").getElementsByTagName("img")[0].src = "asstes/sound.svg";
        }

        if (current_song.volume == 0) {
            document.getElementById("sound").getElementsByTagName("img")[0].src = "asstes/muted.svg";
        }



    })


}


main()  
