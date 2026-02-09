const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav_links");
const menuBtnIcon = document.getElementById("i");

menuBtn.addEventListener("click", ()=>{
    navLinks.classList.toggle("open");

    const isOpen =navLinks.classList.contains("open");
    menuBtnIcon.setAttribute("class", isOpen? "ph ph-x" : "ph ph-list");

});

//end of toggle and menubar work

navLinks.addEventListener("click", ()=>{
    navLinks.classList.remove("open");
    menuBtnIcon.setAttribute("class"  , "ph ph-list");
});

//end of toggle of menubar by clicking on links

const ScrollRevealOption  = {
  distance: "50px",
  origin:"bottom",
  duration: 1000,
};

//header_container

ScrollReveal().reveal(".header_container p" , {
    ...ScrollRevealOption,
}); 

ScrollReveal().reveal(".header_container h1",{
    ...ScrollRevealOption,
    delay:500,
});

//about section

ScrollReveal().reveal(".about_image img", {
    ...ScrollRevealOption,
    origin:"left",
});

ScrollReveal().reveal(".about_content .section_subheader",{
    ...ScrollRevealOption,
    delay:500,
});

ScrollReveal().reveal(".about_content .section_header",{
    ...ScrollRevealOption,
    delay:1000,
});

ScrollReveal().reveal(".about_content .section_description",{
    ...ScrollRevealOption,
    delay:1500,
});

ScrollReveal().reveal(".about_btn",{
    ...ScrollRevealOption,
    delay:2000,
});

//room container


ScrollReveal().reveal(".room_card",{
    ...ScrollRevealOption,
    interval:500,
});

//service container

ScrollReveal().reveal(".service_list li",{
    ...ScrollRevealOption,
    interval:500,
    origin:"right",
});

