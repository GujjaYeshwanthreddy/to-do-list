let arr = ["i want to eat breakfast by @8pm",
    "i want to wake up  by 6 am",
    "i want to watch at 12pm",
    "i want to play cricket at 8pm"
];

function display() {
    let trs = "";
    for (let ind in arr) {
        trs += ` 
        <tr>
        <td>${arr[ind]}</td>
        <td><button onclick="deleteTask(${ind});">Delete</button></td>
        <td><button onclick="editTask(${ind});">Edit</button></td>
        </tr>`;
    }
    let table = `
    <table border="2px">
    ${trs}
    </table>
    `;
    let h1Elem = document.getElementById("ref");
    h1Elem.innerHTML = table;
}

display();

function deleteTask(ind) {
    let res = confirm("i want to delete task");
    if (res == false) {
        return;
    } // returns true when u  click ok, or else false when u click cancel
    arr.splice(ind, 1); //splice(ind, no of items)

    // console.log(arr);
    display(arr);

}

function editTask(index) {
    let task = prompt("enter task");
    arr[index] = task;
    display();
}

function addTask() {
    let textBoxElem = document.getElementById("textBox");
    let task = textBoxElem.value;
    arr.push(task);
    display();

}