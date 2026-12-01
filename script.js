console.log("javaScript initialized");



async function main() {
    let a = await fetch("http://127.0.0.1:3000/songs/")
    let respons = await a.text()
    console.log(respons);

    let div = document.createElement("div");
    div.innerHTML = respons ;
    let 

}


main()

