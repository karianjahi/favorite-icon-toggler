
const btns  = document.querySelectorAll(".favorite-icon");

// function toggler(btnElement) {
//     let toToggleButton;
//     let color;
//     if(btnElement.textContent === "♡") {
//         toToggleButton = "❤";
//         color = "red";
//     } else {
//         toToggleButton = "♡";
//         color = "black";
//     }
//     return {"button": toToggleButton, "color": color};
// };

// btns.forEach(btn => {
//     btn.addEventListener("click", () => {
//         const toggleResults = toggler(btn);
//         const button = toggleResults["button"];
//         const color = toggleResults["color"];
//         btn.textContent = button;
//         btn.style.color = color;

//     })
// })

btns.forEach(btn => {
    btn.addEventListener("click", () => {
        if (btn.classList.contains("filled")) {
            btn.classList.remove("filled")
            btn.textContent = String.fromCodePoint(9825);
        } else {
            btn.classList.add("filled");
            btn.textContent =  String.fromCodePoint(10084);
           
        }
    })
});


