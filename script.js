const audio = new Audio('309.mp3');  // Asegúrate de que el nombre del archivo coincida exactamente (incluyendo la extensión .mp3, .wav, etc.)
audio.loop = true;
let audioPlaying = false;


document.getElementById("openBtn").addEventListener("click", () => {
  // Reproducir audio
  audio.play().catch(error => {
    console.error("Error al reproducir:", error);
  });
  
  // Resto del código (abrir carta, animaciones, etc.)
  const btn = document.getElementById("openBtn");
  btn.disabled = true;
  btn.textContent = "❤️";
  btn.style.background = "#6d214f";
  btn.style.boxShadow = "none";
  
  document.getElementById("env").classList.add("open");
  typeMessage();
  createHearts();
  createFloatingIcons();
});

function typeMessage() {
  const message = `Mi amor,

Mañana comienzas una de las etapas más importantes de tu vida y no podría estar más emocionado y orgulloso de ti. Me siento increíblemente afortunado de estar a tu lado en este momento tan especial. Juntos hemos superado muchos retos, y me hace muy feliz saber que este es el inicio de una nueva aventura que viviremos de la mano.

Sé que al final no es la universidad que ambos queríamos, pero quiero que mires hacia atrás y veas todo el esfuerzo que has hecho para llegar hasta este momento, y te sientas realmente orgullosa de ti.

Quiero que sepas que te acompañaré en cada paso de este camino: en las noches de estudio, en las celebraciones de cada examen aprobado, en los momentos de estrés y en cada nueva meta que alcances. Mi deseo es estar contigo desde el primer día de clases hasta el día que te gradúes, viendo cómo te conviertes en la gran profesional que sé que serás. Y si alguna vez te sientes abrumada y quieres rendirte, jamás te dejaré sola, porque somos un equipo.

Siempre estaré para ti, mi corazón de pollo. Confía en tu talento y en todo lo que eres capaz de hacer. Estoy seguro de que lo harás increíble.

Te amo, Majo, te amo demasiado. Gracias por ser parte de mi familia. ❤️`;

  let i = 0;
  const typedEl = document.getElementById("typed");
  typedEl.innerHTML = "";
  typedEl.style.opacity = "0";
  
  // Añadir un pequeño retraso para que se abra completamente el sobre
  setTimeout(() => {
    typedEl.style.transition = "opacity 0.5s ease";
    typedEl.style.opacity = "1";
    
    function typing() {
      if (i < message.length) {
        typedEl.innerHTML += message.charAt(i);
        i++;
        setTimeout(typing, 30);
      }
    }
    typing();
  }, 800);
}

function createHearts() {
  const heartsContainer = document.querySelector(".hearts");
  heartsContainer.innerHTML = "";
  
  for (let i = 0; i < 25; i++) {
    setTimeout(() => {
      const heart = document.createElement("div");
      heart.innerHTML = ["❤️", "💖", "💗"][Math.floor(Math.random() * 3)];
      heart.style.position = "fixed";
      heart.style.left = Math.random() * window.innerWidth + "px";
      heart.style.top = window.innerHeight + 50 + "px";
      heart.style.fontSize = Math.random() * 25 + 15 + "px";
      heart.style.animation = `float ${Math.random() * 3 + 2}s ease-in forwards`;
      heart.style.opacity = Math.random() * 0.5 + 0.5;
      heartsContainer.appendChild(heart);
      
      setTimeout(() => heart.remove(), 5000);
    }, i * 200);
  }
}

function createFloatingIcons() {
  const iconsContainer = document.querySelector(".floating-icons");
  iconsContainer.innerHTML = "";
  
  const icons = ["❤️", "✨", "🌟", "💫", "📜", "✉️"];
  const colors = ["#8b4513", "#6d214f", "#c70039", "#ff4d6d", "#d4a59a"];
  
  for (let i = 0; i < 20; i++) {
    const icon = document.createElement("div");
    icon.innerHTML = icons[Math.floor(Math.random() * icons.length)];
    icon.style.position = "fixed";
    icon.style.left = Math.random() * window.innerWidth + "px";
    icon.style.top = Math.random() * window.innerHeight + "px";
    icon.style.fontSize = Math.random() * 20 + 10 + "px";
    icon.style.opacity = "0.5";
    icon.style.animation = `float ${Math.random() * 10 + 5}s linear infinite`;
    icon.style.animationDelay = Math.random() * 5 + "s";
    icon.style.color = colors[Math.floor(Math.random() * colors.length)];
    iconsContainer.appendChild(icon);
  }
}