const cores = ["red", "blue", "green", "yellow", "pink", "purple"];
document.getElementById("botao").addEventListener("click", function() {
    const aleatorio = Math.floor(Math.random() * cores.length);
    document.body.style.backgroundColor = cores[aleatorio];
});