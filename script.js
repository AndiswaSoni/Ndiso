```javascript
function openSurprise() {

    const intro = document.getElementById("intro");
    const website = document.getElementById("website");

    intro.style.display = "none";
    website.style.display = "block";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}
```
