// variablar
let age = 17 // ålder
let vip = false // vip status

// hämtar button som med id="enterBtn"
const enterBtn = document.getElementById("enterBtn");
// koden körs när man klickar på den 
enterBtn.addEventListener("click", function() {
    // hämtar värdet från age inputfält
    age = Number(document.getElementById("ageinput").value);
    // hämtar värdet från checkboxen, om den är ikryssad eller inte
    vip = document.getElementById("vipcheck").checked;

    if (vip) { // om vip kryssad 
        alert("Welcome in VIP customer"); // visas den 
        return; // skippa ålder
    }
    if (age >= 18) { // om ålder är 18 år eller över 
        alert("Access granted"); // visas den
    } 
    else { // om inget av ovan stämms 
        alert("Acess denied, you must be over 18 yeares old"); // visas den
    }
        
});
