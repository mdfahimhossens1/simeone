var typed = new Typed(".auto-type", {
    strings: ["I'm Fahim Hossen.", "I'm a Web Developer.", "I'm a Digital Marketer."],
    typeSpeed: 100,
    backSpeed: 100,
    loop: true
})

window.addEventListener('scroll', function(){
    let header = this.document.querySelector('.primary-wrapper');
    header.classList.toggle('sticky', this.window.scrollY > 0);
});

// scroll up top button
$(document).ready( function(){

    $(window).scroll(function(){
      if($(this).scrollTop() > 40){
        $('.scrollUp').fadeIn();
      }else{
        $('.scrollUp').fadeOut();
      }
    });
  
    $('.scrollUp').click(function(){
      $('html, body').animate({scrollTop : 0}, 800);
    });
  });