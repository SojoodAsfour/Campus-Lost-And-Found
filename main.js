const lostForm = document.forms['lostForm'];

let items = [];

if(localStorage.getItem("lostItems") != null){
    items = JSON.parse(localStorage.getItem("lostItems"));
}

displayItems(items);

lostForm.onsubmit = (e)=>{
    e.preventDefault();

    const item = {
        itemName: lostForm.itemName.value,
        place: lostForm.place.value,
        date: lostForm.date.value,
        description: lostForm.description.value,
        status: lostForm.status.value
    };

    if(item.itemName == "" || item.place == "" || item.date == ""){
        alert("please fill main data");
    }else{
        items.push(item);
        localStorage.setItem("lostItems", JSON.stringify(items));
        displayItems(items);
        lostForm.reset();
    }
}

function displayItems(list){
    const result = list.map((item, index)=>{
        return `
            <tr>
                <td>${index + 1}</td>
                <td>${item.itemName}</td>
                <td>${item.place}</td>
                <td>${item.date}</td>
                <td>${item.description}</td>
                <td class="${item.status == 'Found' ? 'status-found' : 'status-returned'}">
                    ${item.status}
                </td>
                <td>
                    <button onclick="changeStatus(${index})" class="btn btn-warning btn-sm">Returned</button>
                    <button onclick="deleteItem(${index})" class="btn btn-danger btn-sm">Delete</button>
                </td>
            </tr>
        `;
    });

    document.querySelector(".data").innerHTML = result.join("");
    document.querySelector(".count").textContent = "Total items : " + items.length;
}

function deleteItem(index){
    items.splice(index, 1);
    localStorage.setItem("lostItems", JSON.stringify(items));
    displayItems(items);
}

function changeStatus(index){
    items[index].status = "Returned";
    localStorage.setItem("lostItems", JSON.stringify(items));
    displayItems(items);
}

document.querySelector(".allBtn").onclick = ()=>{
    displayItems(items);
}

document.querySelector(".foundBtn").onclick = ()=>{
    const foundItems = items.filter((item)=>{
        return item.status == "Found";
    });

    displayItems(foundItems);
}

document.querySelector(".returnedBtn").onclick = ()=>{
    const returnedItems = items.filter((item)=>{
        return item.status == "Returned";
    });

    displayItems(returnedItems);
}