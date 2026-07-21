// =============================
// Futuristic Radial Menu
// =============================

const menu = document.querySelector(".selector");
const toggle = document.querySelector(".knob");
const items = document.querySelectorAll(".selector ul li");

// Open / Close Menu

toggle.addEventListener("click", () => {

    menu.classList.toggle("active");

    items.forEach((item, index) => {

        if(menu.classList.contains("active")){

            const angle = (360 / items.length) * index;

            item.style.transform =
            `rotate(${angle}deg)
             translate(130px)
             rotate(-${angle}deg)`;

            item.style.opacity = "1";
            item.style.pointerEvents = "auto";

        }

        else{

            item.style.transform =
            "rotate(0deg) translate(0px)";

            item.style.opacity = "0";
            item.style.pointerEvents = "none";

        }

    });

});

// Initially Hidden

items.forEach(item=>{

    item.style.opacity="0";
    item.style.pointerEvents="none";

});

// Click Animation

items.forEach(item=>{

    item.addEventListener("click",()=>{

        item.animate([

            {
                transform:item.style.transform+" scale(1)"
            },

            {
                transform:item.style.transform+" scale(.8)"
            },

            {
                transform:item.style.transform+" scale(1.15)"
            },

            {
                transform:item.style.transform+" scale(1)"
            }

        ],{

            duration:300,
            easing:"ease"

        });

    });

});

// Mouse Glow Effect

document.addEventListener("mousemove",(e)=>{

    const x=e.clientX/window.innerWidth;
    const y=e.clientY/window.innerHeight;

    menu.style.boxShadow=`
    ${x*30-15}px
    ${y*30-15}px
    60px rgba(124,58,237,.25)
    `;

});

// ESC Close

document.addEventListener("keydown",(e)=>{

    if(e.key==="Escape"){

        menu.classList.remove("active");

        items.forEach(item=>{

            item.style.transform="rotate(0deg) translate(0px)";
            item.style.opacity="0";
            item.style.pointerEvents="none";

        });

    }

});