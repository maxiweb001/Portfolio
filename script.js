var typed = new Typed(".text", {
  strings: ["Frontend Developer", "Graphics Designer", "Web Developer"],
  typeSpeed: 100,
  backSpeed: 100,
  backDelay: 1000,
  loop: true,
});

const list = document.querySelector(".navbar")
function menu(){
  list.classList.toggle("visible")
  list.classList.toggle("active")
}

window.onscroll = () => {
  list.classList.remove("visible");
  navbar.classList.remove("active");
};