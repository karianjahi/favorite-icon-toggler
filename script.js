
const btns  = document.querySelectorAll(".favorite-icon");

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


