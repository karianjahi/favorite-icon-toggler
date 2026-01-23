
const btns  = document.querySelectorAll(".btn");

function toggler(btnElement) {
    let toToggleButton;
    let color;
    if(btnElement.textContent === "♡") {
        toToggleButton = "❤";
        color = "red";
    } else {
        toToggleButton = "♡";
        color = "black";
    }
    return {"button": toToggleButton, "color": color};
};

btns.forEach(btn => {
    btn.addEventListener("click", () => {
        const toggleResults = toggler(btn);
        const button = toggleResults["button"];
        const color = toggleResults["color"];
        btn.textContent = button;
        btn.style.color = color;

    })
})




