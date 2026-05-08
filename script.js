// ===== MAIN APP LOGIC =====

// --- Navigation ---
const app = {
  navigate(targetId) {
    document.querySelectorAll('.nav-btn').forEach(b => { b.classList.remove('active'); if(b.dataset.target===targetId) b.classList.add('active'); });
    document.querySelectorAll('.view-section').forEach(s => s.classList.remove('active'));
    document.getElementById(targetId).classList.add('active');
    window.scrollTo({top:0,behavior:'smooth'});
  }
};

document.querySelectorAll('.nav-btn').forEach(b => b.addEventListener('click', e => app.navigate(e.target.dataset.target)));

// --- Skill Tab Navigation ---
document.querySelectorAll('.skill-tab').forEach(tab => {
  tab.addEventListener('click', function() {
    const topic = this.dataset.topic;
    const skill = this.dataset.skill;
    const gallery = this.closest('.skill-gallery');
    gallery.querySelectorAll('.skill-tab').forEach(t => t.classList.remove('active'));
    this.classList.add('active');
    loadSkillContent(topic, skill);
  });
});

function loadSkillContent(topic, skill) {
  const container = document.getElementById(`skill-${topic}`);
  const renderers = { reading: renderReading, listening: renderListening, speaking: renderSpeaking, writing: renderWriting, games: renderGames, tests: renderTests };
  container.innerHTML = renderers[skill](topic);
  if(skill==='tests') initTest(topic);
}

// Load default tab for each topic on first navigate
const loadedTopics = {};
document.querySelectorAll('.nav-btn').forEach(b => {
  b.addEventListener('click', function() {
    const t = this.dataset.target;
    if(t!=='home' && !loadedTopics[t]) { loadedTopics[t]=true; setTimeout(()=>loadSkillContent(t,'reading'),100); }
  });
});

// --- TTS (Text-to-Speech for Listening) ---
function playTTS(text) {
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'en-US'; u.rate = 0.85; u.pitch = 1;
  speechSynthesis.speak(u);
}

// --- Speech Recognition (Speaking) ---
function startSpeaking(expected, resultId, btnEl) {
  const resEl = document.getElementById(resultId);
  
  if (window.location.protocol === 'file:') {
    resEl.innerHTML = '⚠️ <strong>Bloqueo de seguridad:</strong> El navegador no permite usar el micrófono al abrir el archivo directamente.<br><br>💡 <strong>Solución:</strong> Cierra esta página y abre el archivo <code>iniciar_proyecto.bat</code> que está en la carpeta del proyecto.';
    resEl.className = 'speak-result bad';
    return;
  }

  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if(!SpeechRec) { resEl.textContent='⚠️ Tu navegador no soporta reconocimiento de voz. Usa Chrome o Edge.'; resEl.className='speak-result bad'; return; }
  
  const rec = new SpeechRec();
  rec.lang='en-US'; rec.interimResults=false; rec.maxAlternatives=1;
  btnEl.classList.add('recording');
  
  rec.onresult = function(e) {
    const spoken = e.results[0][0].transcript.toLowerCase().replace(/[.,!?]/g,'');
    const exp = expected.toLowerCase().replace(/[.,!?]/g,'');
    const words1 = spoken.split(' '); const words2 = exp.split(' ');
    let matches = 0;
    words2.forEach(w => { if(words1.includes(w)) matches++; });
    const pct = Math.round((matches/words2.length)*100);
    resEl.innerHTML = `<strong>Dijiste:</strong> "${e.results[0][0].transcript}"<br><strong>Precisión:</strong> ${pct}%`;
    resEl.className = pct>=70 ? 'speak-result good' : 'speak-result bad';
    if(pct>=70) resEl.innerHTML += '<br>🎉 ¡Muy bien!';
    else resEl.innerHTML += '<br>💡 Intenta de nuevo. Escucha el modelo primero.';
    btnEl.classList.remove('recording');
  };
  
  rec.onerror = function(e) {
    if (e.error === 'not-allowed') {
      resEl.textContent = 'Permiso denegado. Debes permitir el acceso al micrófono.';
    } else if (e.error === 'network') {
      resEl.textContent = 'Error de red. El reconocimiento de voz en Chrome requiere conexión a internet.';
    } else {
      resEl.textContent = 'No se pudo escuchar. Intenta de nuevo.';
    }
    resEl.className = 'speak-result bad';
    btnEl.classList.remove('recording');
  };
  
  rec.onend = function() { btnEl.classList.remove('recording'); };
  rec.start();
}

// --- Writing Check ---
function checkWriting(topic, idx) {
  const input = document.getElementById(`write-${topic}-${idx}`).value.trim().toLowerCase();
  const answer = CONTENT[topic].writing[idx].answer.toLowerCase();
  const fb = document.getElementById(`write-fb-${topic}-${idx}`);
  if(input===answer) { fb.textContent='¡Correcto! 🎉'; fb.style.color='var(--success)'; fb.style.background='rgba(16,185,129,0.1)'; }
  else { fb.textContent=`Incorrecto. Respuesta: "${CONTENT[topic].writing[idx].answer}"`; fb.style.color='var(--error)'; fb.style.background='rgba(239,68,68,0.1)'; }
  fb.style.padding='0.8rem'; fb.style.borderRadius='8px';
}

// --- Quiz Button Check (for reading comprehension & listening) ---
function checkQuizBtn(btn, isCorrect) {
  const parent = btn.closest('.quiz-options') || btn.parentElement;
  parent.querySelectorAll('.quiz-opt-btn').forEach(b => b.disabled=true);
  if(isCorrect) { btn.classList.add('correct'); }
  else { btn.classList.add('wrong'); parent.querySelectorAll('.quiz-opt-btn').forEach(b => { if(!b.classList.contains('wrong')) { /* find correct */ } }); }
}

// --- Tests Logic ---
const testStates = {};
function initTest(topic) {
  const qs = CONTENT[topic].tests;
  testStates[topic] = {current:0, score:0, total:qs.length};
  showTestQuestion(topic);
}

function showTestQuestion(topic) {
  const state = testStates[topic];
  const qs = CONTENT[topic].tests;
  if(state.current >= qs.length) {
    document.getElementById(`test-body-${topic}`).innerHTML = `<div class="quiz-final"><h3>¡Test Completado!</h3><div class="score-big">${state.score}/${state.total}</div><p style="margin-top:1rem;color:var(--text-secondary)">${state.score>=state.total*0.7?'¡Excelente trabajo! 🎉':'Sigue practicando. ¡Tú puedes! 💪'}</p><button class="game-btn" onclick="initTest('${topic}')">Reintentar</button></div>`;
    return;
  }
  const q = qs[state.current];
  document.getElementById(`test-prog-${topic}`).textContent = `${state.current+1} / ${state.total}`;
  document.getElementById(`test-bar-${topic}`).style.width = `${((state.current+1)/state.total)*100}%`;
  document.getElementById(`test-score-${topic}`).textContent = `${state.score} ✓`;
  document.getElementById(`test-body-${topic}`).innerHTML = `<div class="quiz-q-text">${state.current+1}. ${q.q}</div>
    <div class="quiz-options">${q.opts.map((o,i) => `<button class="quiz-opt-btn" onclick="answerTest('${topic}',${i})">${o}</button>`).join('')}</div>`;
}

function answerTest(topic, idx) {
  const state = testStates[topic];
  const q = CONTENT[topic].tests[state.current];
  const btns = document.querySelectorAll(`#test-body-${topic} .quiz-opt-btn`);
  btns.forEach(b => b.disabled=true);
  btns[q.answer].classList.add('correct');
  if(idx===q.answer) { state.score++; }
  else { btns[idx].classList.add('wrong'); }
  document.getElementById(`test-score-${topic}`).textContent = `${state.score} ✓`;
  state.current++;
  setTimeout(() => showTestQuestion(topic), 1200);
}

// ===== EXISTING INTERACTIVE PANELS =====

// --- Phrasal Verbs ---
document.querySelectorAll('.particle-btn').forEach(btn => {
  btn.addEventListener('click', e => {
    document.querySelectorAll('.particle-btn').forEach(b=>b.classList.remove('active'));
    e.target.classList.add('active');
    document.getElementById('phrasal-title').textContent=`GET ${e.target.dataset.particle.toUpperCase()}`;
    document.getElementById('phrasal-meaning').textContent=e.target.dataset.meaning;
    document.getElementById('phrasal-example').textContent=`"${e.target.dataset.example}"`;
    const r=document.querySelector('.phrasal-result'); r.style.opacity='0'; setTimeout(()=>{r.style.opacity='1';r.style.transition='opacity 0.3s'},50);
  });
});

// --- Passive Voice ---
document.getElementById('transform-btn').addEventListener('click', () => {
  const pr = document.getElementById('passive-result'); pr.innerHTML='';
  [{ text:'The pizza',cls:'tag-purple'},{text:'was',cls:'tag-green'},{text:'eaten',cls:'tag-green'},{text:'by',cls:''},{text:'the dog',cls:'tag-blue'}].forEach((el,i) => {
    setTimeout(()=>{ const s=document.createElement('span'); s.textContent=el.text; if(el.cls)s.className=el.cls; s.style.cssText='opacity:0;transform:translateY(-10px);transition:all 0.4s;display:inline-block'; pr.appendChild(s); void s.offsetWidth; s.style.opacity='1';s.style.transform='translateY(0)'; },i*300);
  });
});

// --- Modifiers ---
const modAdj=document.getElementById('mod-adj'), modAdv=document.getElementById('mod-adv'), modDeg=document.getElementById('mod-deg');
function updateModifiers() {
  let h='The ';
  h += modAdj.checked ? '<span class="word-adj">good</span> ' : '<span class="placeholder">___</span> ';
  h += 'student studies ';
  if(modDeg.checked) h += '<span class="word-deg">very</span> ';
  else if(modAdv.checked) h += '<span class="placeholder">___</span> ';
  h += modAdv.checked ? '<span class="word-adv">hard</span>.' : '<span class="placeholder">___</span>.';
  document.getElementById('mod-sentence').innerHTML=h;
}
modAdj.addEventListener('change',updateModifiers);
modAdv.addEventListener('change',updateModifiers);
modDeg.addEventListener('change',updateModifiers);

// --- Conjugation ---
let currentTense='present', currentAspect='simple';
const conjData = {
  past:{ simple:{s:"I <strong>worked</strong> yesterday.",u:"Acciones terminadas en el pasado."}, continuous:{s:"I <strong>was working</strong> when you called.",u:"Acciones en progreso en el pasado."}, perfect:{s:"I <strong>had worked</strong> before she arrived.",u:"Una acción pasada antes de otra acción pasada."} },
  present:{ simple:{s:"I <strong>work</strong> in an office.",u:"Hábitos, rutinas y hechos generales."}, continuous:{s:"I <strong>am working</strong> right now.",u:"Acciones sucediendo en este momento."}, perfect:{s:"I <strong>have worked</strong> here for 2 years.",u:"Acciones del pasado con resultado en el presente."} },
  future:{ simple:{s:"I <strong>will work</strong> tomorrow.",u:"Decisiones espontáneas o promesas."}, continuous:{s:"I <strong>will be working</strong> at 8 PM tonight.",u:"Acciones en progreso en un futuro específico."}, perfect:{s:"I <strong>will have worked</strong> 8 hours by 5 PM.",u:"Acciones terminadas antes de un punto futuro."} }
};
function updateConj() {
  document.querySelectorAll('.time-node').forEach(n=>n.classList.remove('active'));
  document.querySelector(`.time-node[data-tense="${currentTense}"]`).classList.add('active');
  document.querySelectorAll('.aspect-btn').forEach(b=>b.classList.remove('active'));
  document.querySelector(`.aspect-btn[data-aspect="${currentAspect}"]`).classList.add('active');
  const d=conjData[currentTense][currentAspect];
  document.getElementById('conj-title').textContent=`${currentTense.charAt(0).toUpperCase()+currentTense.slice(1)} ${currentAspect.charAt(0).toUpperCase()+currentAspect.slice(1)}`;
  document.getElementById('conj-sentence').innerHTML=d.s;
  document.getElementById('conj-use').textContent=`Uso: ${d.u}`;
}
document.querySelectorAll('.time-node').forEach(n=>n.addEventListener('click',e=>{currentTense=e.target.dataset.tense;updateConj();}));
document.querySelectorAll('.aspect-btn').forEach(b=>b.addEventListener('click',e=>{currentAspect=e.target.dataset.aspect;updateConj();}));

// --- Modals ---
const slider=document.getElementById('certainty-slider');
slider.addEventListener('input', e => {
  const v=parseInt(e.target.value); let w,s,c;
  if(v===0){w="CAN'T";s="It <strong>can't</strong> be David. (He is in Europe now)";c="var(--accent-3)";}
  else if(v===50){w="MIGHT / COULD";s="It <strong>might</strong> be David. (He sometimes visits today)";c="var(--accent-1)";}
  else{w="MUST";s="It <strong>must</strong> be David. (He texted me he is outside)";c="var(--accent-2)";}
  document.getElementById('modal-word').textContent=w;
  document.getElementById('modal-word').style.color=c;
  document.getElementById('modal-word').style.textShadow=`0 0 20px ${c}`;
  document.getElementById('modal-sentence').innerHTML=s;
});
