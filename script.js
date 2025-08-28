const backToTop = document.getElementById("back-to-top");
const header = document.getElementById("hero");
const sticky = header.offsetTop;

window.onscroll = function () {
  stickyFunction();
  scrollFunction();
};

function stickyFunction() {
  if (window.pageYOffset > sticky) {
    header.classList.add("sticky");
  } else {
    header.classList.remove("sticky");
  }
}

function scrollFunction() {
  if (
    document.body.scrollTop > 100 ||
    document.documentElement.scrollTop > 100
  ) {
    backToTop.style.display = "block";
  } else {
    backToTop.style.display = "none";
  }
}


backToTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});


 AOS.init({
   duration: 1000, // fade speed (ms)
   once: true, // run animation only once
 });