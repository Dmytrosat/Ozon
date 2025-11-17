(() => {
    "use strict";
    const e = () => fetch("https://jsonplaceholder.typicode.com/todos").then(e => e.json()).then(e => {
        console.log(e)
    });
    (() => {
        const e = document.getElementById("cart"),
            t = document.querySelector(".cart"),
            c = t.querySelector(".cart-close");
        e.addEventListener("click", () => {
            t.style.display = "flex"
        }), c.addEventListener("click", () => {
            t.style.display = ""
        })
    })(), document.getElementById("cart"), console.log(e()), e()
})();