document.addEventListener("DOMContentLoaded", function () {

const guardar = document.getElementById("buttonText")

guardar.addEventListener("click", function(){

    const dato = document.getElementById("inputText").value.trim();
    localStorage.setItem("dato", dato);


})

})
