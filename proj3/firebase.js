// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB7_1v0pox92OF0zbCo7nBPIW4EjKINGk4",
  authDomain: "saviml300proj3.firebaseapp.com",
  projectId: "saviml300proj3",
  storageBucket: "saviml300proj3.firebasestorage.app",
  messagingSenderId: "831839584265",
  appId: "1:831839584265:web:19cacf37bee71baf3978d8",
  measurementId: "G-9HB05QXVEF"
};

firebase.initializeApp(firebaseConfig);

const db = firebase.database();
let dbRef = db.ref("text");

//  var data ={
//    name: "q",
//    word: "hello"
//  }
 
// dbRef.push(data);


let chatContainer = document.getElementById("chat-container");
let entry = document.getElementById("text-input-entry");
let share = document.getElementById("text-input-submit");


dbRef.on("child_added", gotText);

function setup() {
  
  
 // Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB7_1v0pox92OF0zbCo7nBPIW4EjKINGk4",
  authDomain: "saviml300proj3.firebaseapp.com",
  projectId: "saviml300proj3",
  storageBucket: "saviml300proj3.firebasestorage.app",
  messagingSenderId: "831839584265",
  appId: "1:831839584265:web:19cacf37bee71baf3978d8",
  measurementId: "G-9HB05QXVEF"
};

firebase.initializeApp(firebaseConfig);

const db = firebase.database();
let dbRef = db.ref("text");

//  var data ={
//    name: "q",
//    word: "hello"
//  }
 
// dbRef.push(data);


let chatContainer = document.getElementById("chat-container");
let entry = document.getElementById("text-input-entry");
let share = document.getElementById("text-input-submit");


dbRef.on("child_added", gotText);

function gotText(data) {
  let id = data.key;
  let value = data.val();
  console.log(value);
  chatContainer.innerHTML =
    "<div class='response'>" + value + "</div>" + chatContainer.innerHTML;
}

//click button will run this function
const textInputSubmit = document.getElementById("text-input-submit");
textInputSubmit.addEventListener("click", submitText);

let textContainerElement = document.getElementById("text-input-entry");

function submitText() {
  let textToSubmit = textContainerElement.value; //gets text value from textbox
  let newKey = dbRef.push().key; //ask firebase to give you a new key / 'name'
  let updates = {}; //send firebase list of values
  updates[newKey] = textToSubmit;
  dbRef.update(updates);
}


 
}

function gotText(data) {
  let id = data.key;
  let value = data.val();
  console.log(value);
  chatContainer.innerHTML =
    "<p>" + value + "</p>" + chatContainer.innerHTML;
}

 let colors = ['red', 'white', 'blue'];
let randomColors;
let value;
let img;

function preload() {
  img=loadImage("https://cdn.glitch.global/a53e53a1-844e-4150-b92f-ddd017e3d345/genzindex.jpg?v=1732862363381");
}

function setup() {
  
 let canvas = createCanvas(windowWidth, windowHeight);
  canvas.position(0, 0);
  canvas.style('z-index', '-1')
  background(0, 0, 0);
  
  for (let x = 00; x <= 2000; x = x + 600) { 
    for (let y = 00; y <= 2000; y = y + 820) {
      image(img, x, y);
    }
  
  }
  
}

function draw() {
  randomColor = random(colors);
  frameRate(15 );
  randomText();
}

//click button will run this function
const textInputSubmit = document.getElementById("text-input-submit");
textInputSubmit.addEventListener("click", submitText);

let textContainerElement = document.getElementById("text-input-entry");

function submitText() {
  let textToSubmit = textContainerElement.value; //gets text value from textbox
  let newKey = dbRef.push().key; //ask firebase to give you a new key / 'name'
  let updates = {}; //send firebase list of values
  updates[newKey] = textToSubmit;
  dbRef.update(updates);
}

function randomText() {
  let randomX = random(1500);
let randomY = random(1500);
  fill(randomColor);
  let textToSubmit = textContainerElement.value;
  text(textToSubmit, randomX, randomY);  
  
}


$(document).ready(function() { 
  
  $('.continue').hide();
  
   
  
  $('.imagine').click(function() {
      $('.continue').slideToggle("slow");
    });
  
  
 
  
  
  
    });
    
