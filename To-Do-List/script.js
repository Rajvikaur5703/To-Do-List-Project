const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");

function addTask(){
    if(inputBox.value === '')  //to check input box is empty
    {
        alert("You must write something!");
    }
    else{
        let li = document.createElement("li");
        li.innerHTML = inputBox.value; //text added in input box
        listContainer.appendChild(li);  //displaying in list container
        let span = document.createElement("span"); //to display cross side the text
        span.innerHTML = "\u00d7";
        li.appendChild(span);
    }
    inputBox.value='';
    saveData();
}

listContainer.addEventListener("click", function(e)
{
    if(e.target.tagName === "LI"){  //if clicked li
        e.target.classList.toggle("checked");  //if already checked then it will remove
        saveData();
    }
    else if(e.target.tagName === "SPAN"){  //if clicked on span it will delete the element
        e.target.parentElement.remove();
        saveData();
    }
}, false);

function saveData(){
    localStorage.setItem("data", listContainer.innerHTML);
}

function showTask(){
    listContainer.innerHTML = localStorage.getItem("data");
}
showTask();