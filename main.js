let stars = document.getElementById("stars");
let moon = document.getElementById("moon");
let mountains3 = document.getElementById("mountains3");
let mountains4 = document.getElementById("mountains4");
let river = document.getElementById("river");
let boat = document.getElementById("boat");
let mountains7 = document.getElementById("mountains7");
let logo = document.querySelector(".logo-header");
let main = document.querySelector(".main");

window.onscroll = function ()
{
    let value = scrollY;
    stars.style.left = value + 'px';
    moon.style.top = value * 4 + 'px';
    mountains3.style.top = value * 2 + 'px';
    mountains4.style.top = value * 1.5 + 'px';
    river.style.top = value + 'px';
    boat.style.top = value + 'px';
    boat.style.left = value * 3 + 'px';
    logo.style.fontSize = value + 'px';

    if (scrollY >= 67)
    {
        logo.style.fontSize = "67px";
        logo.style.position = "fixed";

        if (scrollY >= 430)
        {
            logo.style.display = "none";
        } else
        {
            logo.style.display = "block";
        }

        if (scrollY >= 127)
        {
            main.style.background = "linear-gradient(#376281, #10001f)";
        } else
        {
            main.style.background = "linear-gradient(#200016, #10001f)";
        }
    }
};
