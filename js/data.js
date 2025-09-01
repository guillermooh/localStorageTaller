document.addEventListener("DOMContentLoaded", function(){

    const lugar = document.getElementById("data")
    const dato = localStorage.getItem("dato")
    lugar.innerHTML = dato
})