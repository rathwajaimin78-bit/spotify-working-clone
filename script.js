console.log("javaScript insiled");






async function main() {
    let a = await fetch("http://127.0.0.1:3000/songs/")
    let respons = await a.text()

    console.log(respons);

}


main()

