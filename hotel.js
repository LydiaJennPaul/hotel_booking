let formtag = document.getElementById("formtag");
let nameid = document.getElementById("nameid");
let roomtypeid = document.getElementById("roomtypeid");
let displaydiv = document.getElementById("displaydiv");
formtag.addEventListener("submit", function hotelfunction(e){
e.preventDefault();

const namedata = nameid.value;
const roomtypedata = roomtypeid.value;

// Creating the display div

const newdivcreate = document.createElement("div");
displaydiv.appendChild(newdivcreate);

// Creating the name input

const nameinputcreate = document.createElement("input");
nameinputcreate.value = namedata;
nameinputcreate.setAttribute("readonly", "readonly");
newdivcreate.appendChild(nameinputcreate);

// Creating the room type input

const roomtypeinputcreate = document.createElement("input");
roomtypeinputcreate.value = roomtypedata;
roomtypeinputcreate.setAttribute("readonly", "readonly");
newdivcreate.appendChild(roomtypeinputcreate);

// Creating the edit button

const editbuttoncreate = document.createElement("button");
editbuttoncreate.innerHTML = "Edit";
newdivcreate.appendChild(editbuttoncreate);

editbuttoncreate.addEventListener("click", function editfunction(){
nameinputcreate.removeAttribute("readonly"," readonly");
roomtypeinputcreate.removeAttribute("readonly"," readonly");
})

// Creating the save button

const savebuttoncreate = document.createElement("button");
savebuttoncreate.innerHTML = "Save";
newdivcreate.appendChild(savebuttoncreate);

savebuttoncreate.addEventListener("click", function savefunction(){
nameinputcreate.setAttribute("readonly", "readonly");
roomtypeinputcreate.setAttribute("readonly", "readonly");
})

// Creating the delete button
const deletebuttoncreate = document.createElement("button");
deletebuttoncreate.innerHTML = "Delete";
newdivcreate.appendChild(deletebuttoncreate);

deletebuttoncreate.addEventListener("click", function deletefunction(){
newdivcreate.remove();
})

})