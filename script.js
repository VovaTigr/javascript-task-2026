const months = ["Январь", "Февраль", "Март", "Апрель", "Май", "Июнь", "Июль", "Август", "Сентябрь", "Октябрь", "Ноябрь", "Декабрь"];

for (let i = 0; i < months.length; i++) {
    if (months[i].startsWith("С")) {
        alert(months[i]);
    }
}

const button = document.getElementById("change");

function change() {
    const div = document.getElementById("lorem");
    if (div.style.color === "red") {
        div.style.color = "blue";
        div.style.border = "5px solid blue";
    } else {
        div.style.color = "red";
        div.style.border = "5px solid red";
    }
}

const display = document.getElementById("display");

function yourChoice() {
    const select = document.getElementById("animals");
    const value = select.value;
    display.innerHTML = "Вы выбрали: " + value;
}
