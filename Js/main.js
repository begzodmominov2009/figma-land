const header = document.getElementById("header")


window.addEventListener("scroll", () => {
    if (scrollY > 120) {
        header.classList.add("shrink")
    } else {
        header.classList.remove("shrink")
    }

})