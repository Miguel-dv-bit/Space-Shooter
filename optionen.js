$(document).ready(function () {
    const audio = document.getElementById("musik");
    const pegel = document.getElementById("lautstaerke");

    pegel.addEventListener("input", function () {
        audio.volume = parseFloat(this.value);
    });
});