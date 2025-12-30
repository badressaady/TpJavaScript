let slides = document.querySelectorAll(".slides img");
let slideIndex=0;
let intervalId= null;

document.addEventListener("DOMContentLoaded",initializeSlide);

function initializeSlide(){
    if(slides.length>0){
        slides[slideIndex].classList.add("displaySlide"); //show the first image
        
    }
};
function showSlide(Index){

    if(Index >= slides.length){
        slideIndex = 0;
    }else if(Index < 0){
        slideIndex = slides.length-1;
    }

    
    slides.forEach(slide => {
        slide.classList.remove("displaySlide");  //hide all the slides
    });
    slides[slideIndex].classList.add("displaySlide");  //show the current slide
}
function nextSlide(){
    slideIndex++;
    showSlide(slideIndex);
}
function prevSlide(){
    slideIndex--;
    showSlide(slideIndex);
}