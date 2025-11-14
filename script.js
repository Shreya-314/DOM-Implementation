// To change the text
document.getElementById('btn').addEventListener('click', function() {
    const name = document.getElementById('name').value;
    const header = document.getElementById('head');
    if(name.trim() != "") {
        header.textContent = `Hello, ${name}`;
    }
});

// To chage the color
document.getElementById('red').addEventListener('click', () => {
    document.getElementById('red').style.backgroundColor = "red";
});
document.getElementById('blue').addEventListener('click', () => {
    document.getElementById('blue').style.backgroundColor = "blue";
});
document.getElementById('yellow').addEventListener('click', () => {
    document.getElementById('yellow').style.backgroundColor = "yellow";
});
document.getElementById('green').addEventListener('click', () => {
    document.getElementById('green').style.backgroundColor = "green";
});

