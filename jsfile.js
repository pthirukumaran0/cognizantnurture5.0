

console.log("Welcome to Event Portal");

window.onload = function () {

    alert("Event Portal Loaded Successfully");

    showEvents();

};



function showMessage(){

    document.getElementById("output1").innerHTML =
    "JavaScript is working successfully";

}


const eventTitle = "Music Night";

const eventDay = "20 August 2025";

let totalSeats = 50;



function updateSeatInfo(){

    document.getElementById("eventInfo").innerHTML =
    `Event : ${eventTitle} <br>
     Date : ${eventDay} <br>
     Seats : ${totalSeats}`;

}



function increaseSeat(){

    totalSeats++;

    updateSeatInfo();

}



function decreaseSeat(){

    totalSeats--;

    updateSeatInfo();

}





let events = [

    {
        name:"Music Night",
        category:"music",
        seats:20
    },

    {
        name:"Sports Meet",
        category:"sports",
        seats:10
    },

    {
        name:"Food Festival",
        category:"food",
        seats:0
    }

];



function registerUser(){

    try{

        if(events[0].seats <= 0){

            throw "No seats available";

        }

        events[0].seats--;

        document.getElementById("output3").innerHTML =
        "Registration Successful";

    }

    catch(error){

        document.getElementById("output3").innerHTML =
        error;

    }

}



// Task 4

let count = 0;



function addEvent(){

    events.push({

        name:"Dance Show",

        category:"music",

        seats:25

    });

    document.getElementById("output4").innerHTML =
    "New Event Added";

}



function showCount(){

    count++;

    document.getElementById("output4").innerHTML =
    "Total Registrations : " + count;

}



function filterEvents(category){

    return events.filter(function(event){

        return event.category == category;

    });

}



// Task 5

function Event(name, category, seats){

    this.name = name;

    this.category = category;

    this.seats = seats;

}



Event.prototype.checkAvailability = function(){

    if(this.seats > 0){

        return "Seats Available";

    }

    else{

        return "No Seats";

    }

};



function showObject(){

    let obj = new Event(

        "Art Show",

        "art",

        15

    );

    let result = "";

    Object.entries(obj).forEach(function(data){

        result += data[0] + " : " + data[1] + "\n";

    });

    result += obj.checkAvailability();

    document.getElementById("output5").innerHTML =
    result;

}



// Task 6

function showMusicEvents(){

    let musicEvents = events.filter(function(event){

        return event.category == "music";

    });

    let output = "";

    musicEvents.map(function(event){

        output += event.name + "<br>";

    });

    document.getElementById("eventList").innerHTML =
    output;

}



// Task 7

function showEvents(){

    let container =
    document.getElementById("cards");

    if(container){

        container.innerHTML = "";

        events.forEach(function(event){

            let div =
            document.createElement("div");

            div.className = "eventCard";

            div.innerHTML =
            "<h3>" + event.name + "</h3>" +
            "<p>Category : " + event.category + "</p>" +
            "<p>Seats : " + event.seats + "</p>";

            container.appendChild(div);

        });

    }

}



// Task 8

function searchEvent(){

    let value =
    document.getElementById("searchBox").value;

    document.getElementById("output8").innerHTML =
    "Searching : " + value;

}



function filterCategory(){

    let category =
    document.getElementById("category").value;

    document.getElementById("output8").innerHTML =
    "Selected : " + category;

}



// Task 9

function fetchData(){

    document.getElementById("loading").style.display =
    "block";

    fetch("https://jsonplaceholder.typicode.com/posts/1")

    .then(response => response.json())

    .then(data => {

        document.getElementById("loading").style.display =
        "none";

        document.getElementById("output9").innerHTML =
        data.title;

    })

    .catch(error => {

        console.log(error);

    });

}



async function fetchAsyncData(){

    try{

        let response =
        await fetch("https://jsonplaceholder.typicode.com/posts/2");

        let data =
        await response.json();

        document.getElementById("output9").innerHTML =
        data.title;

    }

    catch(error){

        console.log(error);

    }

}



// Task 10

function es6Demo(){

    const portalName = "Event Portal";

    let activeUsers = 100;

    let event = {

        name:"Music Night",

        location:"Salem"

    };

    let {name, location} = event;

    let copiedEvents = [...events];

    document.getElementById("output10").innerHTML =

    portalName + "<br>" +

    activeUsers + "<br>" +

    name + "<br>" +

    location + "<br>" +

    copiedEvents.length;

}



// Task 11

function submitForm(event){

    event.preventDefault();

    let username =
    document.getElementById("name").value;

    let email =
    document.getElementById("email").value;

    if(username == "" || email == ""){

        document.getElementById("formOutput").innerHTML =
        "Please fill all fields";

    }

    else{

        document.getElementById("formOutput").innerHTML =
        "Registration Successful";

    }

}



// Task 12

function sendData(){

    document.getElementById("output12").innerHTML =
    "Sending Data...";

    setTimeout(function(){

        fetch("https://jsonplaceholder.typicode.com/posts",{

            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify({

                name:"Rahul",

                event:"Music Night"

            })

        })

        .then(response => response.json())

        .then(data => {

            document.getElementById("output12").innerHTML =
            "Data Sent Successfully";

        });

    },2000);

}



// Task 13

function debugDemo(){

    console.log("Debug Started");

    let x = 10;

    let y = 20;

    let total = x + y;

    console.log(total);

    document.getElementById("output13").innerHTML =
    "Result : " + total;

}



function buggyCode(){

    try{

        let value = null;

        console.log(value.name);

    }

    catch(error){

        document.getElementById("output13").innerHTML =
        error;

    }

}



// Task 14

$(document).ready(function(){

    $("#hideBtn").click(function(){

        $("#jqueryCard").fadeOut();

    });

    $("#showBtn").click(function(){

        $("#jqueryCard").fadeIn();

    });

    $("#registerBtn").click(function(){

        $("#jqOutput").text(
            "jQuery Button Clicked"
        );

    });

});
