(function(){
    const aura = document.getElementById('aura');
    const flowers = ['🌸','🌼','💮','🌺','🌻'];
    let mouseX = window.innerWidth/2;
    let mouseY = window.innerHeight/2;
    let auraX = mouseX, auraY = mouseY;

    // Smoothly follow mouse for the aura
    function updateAura(){
        auraX += (mouseX - auraX) * 0.28;
        auraY += (mouseY - auraY) * 0.28;
        aura.style.transform = `translate(${auraX}px, ${auraY}px)`;
        requestAnimationFrame(updateAura);
    }
    requestAnimationFrame(updateAura);

    // Create flower at pointer position
    function createFlower(x,y){
        const el = document.createElement('div');
        el.className = 'flower';
        el.textContent = flowers[Math.floor(Math.random()*flowers.length)];
        const size = Math.random()*12 + 14;
        el.style.fontSize = size + 'px';
        const rot = (Math.random()*40 - 20) + 'deg';
        el.style.left = (x - size/2) + 'px';
        el.style.top = (y - size/2) + 'px';
        el.style.transform = `translateY(0) rotate(${rot})`;
        document.body.appendChild(el);
        // remove after animation
        el.addEventListener('animationend', ()=> el.remove());
    }

    // Throttle flower creation a bit to avoid too many elements
    let lastTime = 0;
    window.addEventListener('mousemove', (e)=>{
        mouseX = e.clientX;
        mouseY = e.clientY;
        const now = Date.now();
        if(now - lastTime > 60){ // ~16 per second
            createFlower(e.clientX + (Math.random()*10-5), e.clientY + (Math.random()*10-5));
            lastTime = now;
        }
    }, {passive:true});

    // Also create occasional flowers when clicking
    window.addEventListener('click', (e)=>{
        for(let i=0;i<6;i++){
            setTimeout(()=> createFlower(e.clientX + (Math.random()*40-20), e.clientY + (Math.random()*40-20)), i*40);
        }
    });

    // make sure aura stays on resize
    window.addEventListener('resize', ()=>{
        mouseX = window.innerWidth/2; mouseY = window.innerHeight/2;
    });
})();
