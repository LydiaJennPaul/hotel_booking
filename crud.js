let formtag = document.getElementById("formtag");
let emailid = document.getElementById("emailid");
let displaydiv = document.getElementById("displaydiv");

formtag.addEventListener("submit", function crudfunction(e){
    e.preventDefault();
    // alert(emailid.value);
    const emaildata = emailid.value;
    const namedata = nameid.value;

    const newdivcreate = document.createElement("div");
    displaydiv.appendChild(newdivcreate);

    
    const inputtagcreate = document.createElement("input");
    inputtagcreate.value = emaildata;
    inputtagcreate.setAttribute("readonly", "readonly");
    newdivcreate.appendChild(inputtagcreate);



    const nameinputcreate = document.createElement("input");
    nameinputcreate.value = namedata;
    nameinputcreate.setAttribute("readonly", "readonly");
    newdivcreate.appendChild(nameinputcreate);



    const editbuttoncreate = document.createElement("button");
    editbuttoncreate.innerHTML = "Edit";
    newdivcreate.appendChild(editbuttoncreate);

    editbuttoncreate.addEventListener("click", function editfunction(){
        inputtagcreate.removeAttribute("readonly"," readonly");
        nameinputcreate.removeAttribute("readonly"," readonly");
    })

    



    const savebuttoncreate = document.createElement("button");
    savebuttoncreate.innerHTML = "Save";
    newdivcreate.appendChild(savebuttoncreate);

    savebuttoncreate.addEventListener("click", function savefunction(){
        inputtagcreate.setAttribute("readonly", "readonly");
        nameinputcreate.setAttribute("readonly", "readonly");
    })


   




    const deletebuttoncreate = document.createElement("button");
    deletebuttoncreate.innerHTML = "Delete";
    newdivcreate.appendChild(deletebuttoncreate);

    deletebuttoncreate.addEventListener("click", function deletefunction(){
        newdivcreate.style.display = "none";
    })


    
})