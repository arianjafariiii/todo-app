
const list = document.getElementById("list-container");
const listItem = document.querySelector("ul li");
const addBtn = document.querySelector("button");
const input = document.getElementById("input-box");
const removeBtn = document.querySelector("ul li span");

const createRow = (name) => {
    if(input.value === "") {
        alert("You most enter somthing!")
    }else {
        list.innerHTML += `
    <li>
        ${name.value}
        <span>\u00d7</span>
    </li>
    `
    name.value = "";
    }
    
};

addBtn.addEventListener("click", () => {
    createRow(input);
    saveData();
});

list.addEventListener ("click", (e) => {
    if(e.target.tagName === "LI"){ 
        e.target.classList.toggle("checked");
    }
    else if(e.target.tagName === "SPAN"){
        e.target.parentElement.remove();
    }
    saveData();
});

const saveData = () => {
    localStorage.setItem("data", list.innerHTML);
}

const getData = () => {
    list.innerHTML = localStorage.getItem("data");
}


getData();






