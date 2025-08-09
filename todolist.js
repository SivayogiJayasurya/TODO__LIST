function addTask() {
    var taskInput = document.getElementById("taskinput").value;
    if (taskInput=="") {
        alert("Add a task");
        return;
    }
    var taskList=document.getElementById("tasklist")
    var listItems=document.createElement('li')//creating the element
    taskList.appendChild(listItems)//append it into ul

    listItems.innerText=taskInput//displaying the content in the html through js

    var buttoncontainer=document.createElement('div')//creating the div tag inside the listItems
    listItems.appendChild(buttoncontainer)
    buttoncontainer.className="task-button" //giving the class name for div tag i.e buttoncontainer


    var deletebutton=document.createElement('button')//creating the button tag inside the buttoncontainer
    deletebutton.className="delete-button"
    buttoncontainer.appendChild(deletebutton)
    deletebutton.innerText="DELETE"

    var completebutton=document.createElement('button')//creating the button tag inside the buttoncontainer
    buttoncontainer.appendChild(completebutton)
    completebutton.innerText="Complete"

    //Delete the task
    deletebutton.onclick=function(){
        taskList.removeChild(listItems)
    }

    completebutton.onclick=function(){
        listItems.classList.toggle('completed') //create the class as named as completed
    }

    document.getElementById("taskinput").value=""

}