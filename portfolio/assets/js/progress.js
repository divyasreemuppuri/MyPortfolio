const progressBar = document.querySelector(".progress-bar-scroll");

window.addEventListener("scroll", () => {

    const pageHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const scroll =
        window.scrollY;

    const progress =
        (scroll / pageHeight) * 100;

    progressBar.style.width =
        progress + "%";

});