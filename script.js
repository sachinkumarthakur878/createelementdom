let btn = document.querySelector("button")
let main = document.querySelector("main")

btn.addEventListener("mousemove", function () {
    let div = document.createElement("div")
    //div.innerHTML="hello world"
    var top = Math.floor(Math.random() * 90);
    var left = Math.floor(Math.random() * 95);
    var c1= Math.floor(Math.random() * 256);
    var c2= Math.floor(Math.random() * 256);
    var c3= Math.floor(Math.random() * 256);
    var s1= Math.floor(Math.random() * 256);
    var s2= Math.floor(Math.random() * 256);
    var s3= Math.floor(Math.random() * 256);

    div.style.height = 4 + "rem"
    div.style.width = 4 + "rem"
    div.style.top = top + "%"
    div.style.left = left + "%"
    div.style.borderRadius=50+"%"
    div.style.backgroundColor = "transparent"
    div.style.border = `2px solid` 
    div.style.borderColor = `rgb(${c1}, ${c2}, ${c3})`
    div.style.boxShadow = `2px 4px 30px rgb(${s1}, ${s2}, ${s3})`;
    
    div.style.position = "absolute"
    main.appendChild(div)

})