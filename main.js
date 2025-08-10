function divCreation() {
    // Accessing the main div...
    const mainDiv = document.querySelector('body');
    const textDisable = document.querySelector('.text');
    const buttonChange = document.querySelector('button');
    // Making new Elements
    const newDiv = document.createElement('div');
    const newLabel = document.createElement('label');
    const newTextarea = document.createElement('div');
    const newButton = document.createElement('button');
    const newBox = document.createElement('div');
    // Setting the Attributes
    newDiv.setAttribute('class', 'editor');
    newLabel.setAttribute('for', 'text');
    newTextarea.setAttribute('contenteditable', 'true');
    newTextarea.setAttribute('class', 'text');
    newButton.setAttribute('onclick', 'divCreation()');
    newButton.innerHTML = 'Done';
    newBox.setAttribute('class', 'box');
    // For Disabling the previous Slides
    const classTextDisable = textDisable.getAttribute('class');
    buttonChange.innerHTML = 'Edit';
    buttonChange.className = 'done';
    buttonChange.setAttribute('onclick', 'edit()');
    textDisable.className = classTextDisable + " disable";
    const splitClass = textDisable.getAttribute('class').split(' ');
    if(splitClass[1] === 'disable'){
        textDisable.setAttribute('contenteditable', 'false');
    }
    // Appending the Childs...
    mainDiv.appendChild(newBox);
    newBox.appendChild(newLabel);
    newLabel.appendChild(newDiv);
    newDiv.appendChild(newTextarea);
    newDiv.appendChild(newButton);  
}
// For Editing...
function edit(){
    const textArea = document.querySelector('.text');
    textArea.setAttribute('contenteditable', 'true');
    const button = document.querySelector('.done');
    button.innerHTML = 'Done';
    button.setAttribute('onclick', 'done()');
}
// For Done when previous is edited
function done(){
const textArea = document.querySelector('.text');
    textArea.setAttribute('contenteditable', 'false');
    const button = document.querySelector('.done');
    button.innerHTML = 'Edit';
    button.setAttribute('onclick', 'edit()');
}