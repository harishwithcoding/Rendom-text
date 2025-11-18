let main = document.querySelector("main");
let btn = document.querySelector('button');

let arr = ["Harish verma", "Study in Sheryians", "Sheryians coding school", "Harsh Sir", "Sarthak sharma", "Are the Best Teacher", "Web Development", "MERN Stack"]
btn.addEventListener('click', function () {
    let h1 = document.createElement("h1");
    let a = Math.floor(Math.random() * arr.length);
    h1.innerHTML = arr[a];
    h1.style.position = "absolute";
    let x = Math.random() * 100;
    let y = Math.random() * 100;
    let z = Math.random() * 360;
    let scl = Math.random() * 3;
    let c1 = Math.random() * 256;
    let c2 = Math.random() * 256;
    let c3 = Math.random() * 256;

    h1.style.color = `rgb(${c1},${c2},${c3})`
    h1.style.left = x + '%'
    h1.style.top = y + '%'
    h1.style.rotate = z + 'deg'
    h1.style.scale = scl

    main.appendChild(h1);
    console.log(arr[a]);

})