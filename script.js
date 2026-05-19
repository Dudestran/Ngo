

const sidebar = document.createElement("div");
sidebar.classList.add("sidebar");

sidebar.innerHTML = `

    <h2>Menu</h2>

    <button id="darkModeBtn" class="side-btn">
         Dark Mode
    </button>

    <button id="donateBtn" class="side-btn">
         Donate
    </button>

    <button id="volunteerBtn" class="side-btn">
         Volunteer
    </button>

    <button id="topBtn" class="side-btn">
         Back To Top
    </button>

`;

document.body.appendChild(sidebar);



const sidebarToggle = document.createElement("div");

sidebarToggle.classList.add("sidebar-toggle");
sidebarToggle.innerHTML = "☰";

document.body.appendChild(sidebarToggle);

sidebarToggle.addEventListener("click", () => {
    sidebar.classList.toggle("show-sidebar");
});




const darkModeBtn = document.getElementById("darkModeBtn");

darkModeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

});




const donateBtn = document.getElementById("donateBtn");

donateBtn.addEventListener("click", () => {

    alert("Thank you for supporting Queens Of Change Foundation ❤️");

});




const volunteerBtn = document.getElementById("volunteerBtn");

volunteerBtn.addEventListener("click", () => {

    alert("Volunteer Registration Coming Soon!");

});




const topBtn = document.getElementById("topBtn");

topBtn.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});





document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if(target){
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});




const buttons = document.querySelectorAll(".btn");

buttons.forEach(button => {
    button.addEventListener("click", () => {
        alert("Thank you for supporting Queens Of Change Foundation!");
    });
});




const form = document.querySelector("form");

if(form){

    form.addEventListener("submit", function(e){

        e.preventDefault();

        const name = form.querySelector('input[type="text"]').value;
        const email = form.querySelector('input[type="email"]').value;
        const message = form.querySelector("textarea").value;

        if(name === "" || email === "" || message === ""){
            alert("Please fill all fields!");
        }
        else{
            alert("Message Sent Successfully!");
            form.reset();
        }

    });

}




const cards = document.querySelectorAll(".card");

window.addEventListener("scroll", () => {

    cards.forEach(card => {

        const cardTop = card.getBoundingClientRect().top;

        if(cardTop < window.innerHeight - 100){
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }

    });

});




cards.forEach(card => {

    card.style.opacity = "0";
    card.style.transform = "translateY(50px)";
    card.style.transition = "0.6s ease";

});



const style = document.createElement("style");

style.innerHTML = `



.sidebar{
    position:fixed;
    top:0;
    left:-320px;

    width:300px;
    height:100vh;

    background:linear-gradient(
        180deg,
        #240046,
        #3c096c,
        #5a189a
    );

    backdrop-filter:blur(10px);

    padding:30px 22px;

    transition:0.5s ease;

    z-index:2500;

    box-shadow:
    8px 0 25px rgba(0,0,0,0.35);

    overflow-y:auto;

    border-top-right-radius:25px;
    border-bottom-right-radius:25px;
}



.show-sidebar{
    left:0;
}



.sidebar h2{
    text-align:center;
    font-size:30px;
    margin-bottom:35px;
    color:white;
    letter-spacing:1px;
    font-weight:bold;
}



.side-btn{
    width:100%;

    padding:16px 18px;
    margin-bottom:18px;

    border:none;
    border-radius:16px;

    background:rgba(255,255,255,0.12);

    color:white;

    font-size:17px;
    font-weight:600;

    cursor:pointer;

    display:flex;
    align-items:center;
    gap:12px;

    transition:0.35s ease;

    backdrop-filter:blur(6px);

    box-shadow:
    0 4px 10px rgba(0,0,0,0.2);
}



.side-btn:hover{

    transform:translateX(8px) scale(1.02);

    background:rgba(255,255,255,0.22);

    box-shadow:
    0 8px 18px rgba(0,0,0,0.3);
}

/* Active Click Effect */

.side-btn:active{
    transform:scale(0.96);
}



.sidebar-toggle{

    position:fixed;

    top:5px;
    left:5px;

    width:55px;
    height:55px;

    border-radius:16px;

    background:linear-gradient(
        135deg,
        #7b2cbf,
        #9d4edd
    );

    color:white;

    display:flex;
    justify-content:center;
    align-items:center;

    font-size:30px;

    cursor:pointer;

    z-index:3000;

    transition:0.3s ease;

    box-shadow:
    0 6px 16px rgba(0,0,0,0.3);
}


.sidebar-toggle:hover{

    transform:scale(1.08) rotate(5deg);

    box-shadow:
    0 10px 22px rgba(0,0,0,0.35);
}



.sidebar::-webkit-scrollbar{
    width:6px;
}

.sidebar::-webkit-scrollbar-thumb{
    background:#c77dff;
    border-radius:10px;
}


.sidebar hr{
    border:none;
    height:1px;
    background:rgba(255,255,255,0.2);
    margin:25px 0;
}


.sidebar-user{
    text-align:center;
    margin-bottom:30px;
}

.sidebar-user img{
    width:80px;
    height:80px;
    border-radius:50%;
    object-fit:cover;
    border:3px solid white;
    margin-bottom:10px;
}

.sidebar-user h3{
    color:white;
    font-size:20px;
}

.sidebar-user p{
    color:#ddd;
    font-size:14px;
}


@media(max-width:768px){

    .sidebar{
        width:260px;
        left:-280px;
    }

    .sidebar h2{
        font-size:25px;
    }

    .side-btn{
        font-size:15px;
        padding:14px;
    }

    .sidebar-toggle{
        width:50px;
        height:50px;
        font-size:26px;
    }
}



.dark-mode{
    background:#121212;
    color:white;
}

.dark-mode nav{
    background:#1a1a1a;
}

.dark-mode .card,
.dark-mode .contact-box{
    background:#1e1e1e;
    color:white;
}

.dark-mode footer{
    background:#000;
}

.dark-mode input,
.dark-mode textarea{
    background:#2a2a2a;
    color:white;
    border:1px solid #555;
}



.menu-btn{
    display:none;
    font-size:28px;
    cursor:pointer;
    color:white;
}

nav ul li a.active{
    color:#ffd60a;
}



@media(max-width:768px){

    .menu-btn{
        display:block;
    }

    nav{
        flex-wrap:wrap;
    }

    nav ul{
        display:none;
        flex-direction:column;
        width:100%;
        text-align:center;
        margin-top:10px;
    }

    nav ul.show{
        display:flex;
    }

    nav ul li{
        margin:10px 0;
    }

    .sidebar{
        width:220px;
    }

}

`;


document.head.appendChild(style);