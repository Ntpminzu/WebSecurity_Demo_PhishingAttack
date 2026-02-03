document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        alert("Fullscreen exit blocked!");
        document.documentElement.requestFullscreen();
    }
});
