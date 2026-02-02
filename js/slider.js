(function(){
  function initHeroSlider(){
    const slides = Array.from(document.querySelectorAll('.slide'));
    const dots = Array.from(document.querySelectorAll('.dotbtn'));
    if(!slides.length || !dots.length) return;

    let idx = 0;
    const show = (i)=>{
      idx = (i + slides.length) % slides.length;
      slides.forEach((s, k)=> s.classList.toggle('active', k === idx));
      dots.forEach((d, k)=> d.classList.toggle('active', k === idx));
    };

    dots.forEach(d=>{
      d.addEventListener('click', ()=> show(Number(d.dataset.dot)));
    });

    setInterval(()=> show(idx + 1), 6000);
  }

  document.addEventListener("DOMContentLoaded", initHeroSlider);
})();