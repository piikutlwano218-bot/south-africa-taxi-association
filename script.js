/*=================================================
 South African Taxi Association (SATA)
 script.js
 Author: Student
 Description: Website interactivity
==================================================*/

/* Welcome Message */
window.onload = function () {
    alert("Welcome to the South African Taxi Association (SATA) Website!");
};

/* ==========================================
   Driver Registration Form Validation
========================================== */

function validateForm() {

    let name = document.getElementById("fullname").value;
    let id = document.getElementById("idnumber").value;
    let phone = document.getElementById("phone").value;
    let email = document.getElementById("email").value;

    if (name == "") {
        alert("Please enter your Full Name.");
        return false;
    }

    if (id == "") {
        alert("Please enter your ID Number.");
        return false;
    }

    if (phone == "") {
        alert("Please enter your Phone Number.");
        return false;
    }

    if (email == "") {
        alert("Please enter your Email Address.");
        return false;
    }

    alert("Registration submitted successfully!");

    return true;

}

/* ==========================================
   Contact Form Validation
========================================== */

function contactForm() {

    let fullname = document.getElementById("contactName").value;
    let email = document.getElementById("contactEmail").value;
    let message = document.getElementById("message").value;

    if (fullname == "") {
        alert("Please enter your name.");
        return false;
    }

    if (email == "") {
        alert("Please enter your email.");
        return false;
    }

    if (message == "") {
        alert("Please enter your message.");
        return false;
    }

    alert("Thank you for contacting SATA. We will get back to you soon.");

    return true;

}

/* ==========================================
   Change Header Colour
========================================== */

function changeHeaderColour() {

    document.querySelector("header").style.backgroundColor = "#004d00";

}

/* ==========================================
   Restore Header Colour
========================================== */

function restoreHeaderColour() {

    document.querySelector("header").style.backgroundColor = "#006400";

}

/* ==========================================
   Show Current Date
========================================== */

function showDate() {

    let today = new Date();

    document.getElementById("date").innerHTML =
        "Today's Date: " + today.toDateString();

}

/* ==========================================
   Display Current Time
========================================== */

function showTime() {

    let time = new Date();

    document.getElementById("time").innerHTML =
        "Current Time: " + time.toLocaleTimeString();

}

/* Update time every second */
setInterval(showTime, 1000);

/* ==========================================
   Confirm Registration
========================================== */

function confirmRegistration() {

    let answer = confirm("Do you want to submit your registration?");

    if (answer) {

        alert("Thank you for registering!");

    }

    else {

        alert("Registration cancelled.");

    }

}

/* ==========================================
   Taxi Route Information
========================================== */

function routeInfo(route) {

    alert("You selected the route: " + route);

}

/* ==========================================
   Image Hover Message
========================================== */

function imageMessage() {

    console.log("Taxi image selected.");

}

/* ==========================================
   Scroll to Top Button
========================================== */

function topPage() {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

}

/* ==========================================
   Footer Copyright Year
========================================== */

let year = new Date().getFullYear();

document.addEventListener("DOMContentLoaded", function () {

    let footerYear = document.getElementById("year");

    if (footerYear) {

        footerYear.innerHTML = year;

    }

});