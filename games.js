// ===== GAME RENDERERS =====

// --- Memory Match Game ---
function renderMemoryGame(topic) {
  const pairs = CONTENT[topic].game.pairs;
  let cards = [];
  pairs.forEach(([a,b],i) => { cards.push({id:i,text:a,pairId:i,type:'a'}); cards.push({id:i,text:b,pairId:i,type:'b'}); });
  cards.sort(() => Math.random()-0.5);
  window._memoryState = window._memoryState||{};
  window._memoryState[topic] = {flipped:[],matched:0,total:pairs.length,locked:false};
  return `<div class="game-container"><div class="game-header"><h4>🃏 Memory Match</h4><span class="game-score" id="mem-score-${topic}">0 / ${pairs.length}</span></div>
  <p style="color:var(--text-secondary);margin-bottom:1rem">Encuentra los pares: phrasal verb ↔ significado</p>
  <div class="memory-grid">${cards.map((c,i) => `<div class="memory-card" data-pair="${c.pairId}" data-idx="${i}" data-topic="${topic}" onclick="flipCard(this)">${c.text}</div>`).join('')}</div></div>`;
}

function flipCard(el) {
  const topic = el.dataset.topic;
  const state = window._memoryState[topic];
  if(state.locked || el.classList.contains('flipped') || el.classList.contains('matched')) return;
  el.classList.add('flipped');
  state.flipped.push(el);
  if(state.flipped.length===2) {
    state.locked=true;
    const [a,b] = state.flipped;
    if(a.dataset.pair===b.dataset.pair) {
      a.classList.add('matched'); b.classList.add('matched');
      state.matched++; state.flipped=[]; state.locked=false;
      document.getElementById(`mem-score-${topic}`).textContent=`${state.matched} / ${state.total}`;
      if(state.matched===state.total) setTimeout(()=>alert('¡Felicidades! Completaste el juego 🎉'),300);
    } else {
      setTimeout(()=>{ a.classList.remove('flipped'); b.classList.remove('flipped'); state.flipped=[]; state.locked=false; },1000);
    }
  }
}

// --- Scramble Game ---
function renderScrambleGame(topic) {
  const sents = CONTENT[topic].game.sentences;
  window._scrambleState = window._scrambleState||{};
  window._scrambleState[topic] = {current:0,built:[]};
  const s = sents[0];
  const shuffled = [...s.words].sort(()=>Math.random()-0.5);
  return `<div class="game-container"><div class="game-header"><h4>🧩 Word Order</h4><span class="game-score" id="scr-score-${topic}">1 / ${sents.length}</span></div>
  <p style="color:var(--text-secondary);margin-bottom:1rem">Ordena las palabras para formar la oración correcta en voz pasiva.</p>
  <div class="built-sentence" id="scr-built-${topic}"></div>
  <div class="word-chips" id="scr-chips-${topic}">${shuffled.map((w,i) => `<span class="word-chip" data-word="${w}" onclick="addScrambleWord(this,'${topic}')">${w}</span>`).join('')}</div>
  <div class="game-feedback" id="scr-fb-${topic}"></div>
  <button class="game-btn" onclick="checkScramble('${topic}')">Verificar ✓</button>
  <button class="game-btn" style="background:rgba(255,255,255,0.1);margin-top:0.5rem" onclick="resetScramble('${topic}')">Reiniciar ↻</button></div>`;
}

function addScrambleWord(el, topic) {
  if(el.classList.contains('used')) return;
  el.classList.add('used');
  const built = document.getElementById(`scr-built-${topic}`);
  const w = document.createElement('span');
  w.className='built-word'; w.textContent=el.dataset.word;
  w.onclick=function(){ el.classList.remove('used'); w.remove(); };
  built.appendChild(w);
}

function checkScramble(topic) {
  const built = document.getElementById(`scr-built-${topic}`);
  const words = [...built.querySelectorAll('.built-word')].map(w=>w.textContent).join(' ');
  const state = window._scrambleState[topic];
  const correct = CONTENT[topic].game.sentences[state.current].correct;
  const fb = document.getElementById(`scr-fb-${topic}`);
  if(words===correct) {
    fb.textContent='¡Correcto! 🎉'; fb.style.color='var(--success)';
    state.current++;
    if(state.current < CONTENT[topic].game.sentences.length) {
      setTimeout(()=>{ loadScrambleRound(topic); },1500);
    } else { fb.textContent='¡Completaste todos los ejercicios! 🎉'; }
  } else { fb.textContent='Intenta de nuevo. Revisa el orden.'; fb.style.color='var(--error)'; }
}

function resetScramble(topic) {
  const state = window._scrambleState[topic];
  loadScrambleRound(topic);
}

function loadScrambleRound(topic) {
  const state = window._scrambleState[topic];
  const s = CONTENT[topic].game.sentences[state.current];
  const shuffled = [...s.words].sort(()=>Math.random()-0.5);
  document.getElementById(`scr-built-${topic}`).innerHTML='';
  document.getElementById(`scr-chips-${topic}`).innerHTML=shuffled.map((w,i)=>`<span class="word-chip" data-word="${w}" onclick="addScrambleWord(this,'${topic}')">${w}</span>`).join('');
  document.getElementById(`scr-fb-${topic}`).textContent='';
  document.getElementById(`scr-score-${topic}`).textContent=`${state.current+1} / ${CONTENT[topic].game.sentences.length}`;
}

// --- Category Sort Game ---
function renderCategoryGame(topic) {
  const words = CONTENT[topic].game.words;
  window._catState = window._catState||{};
  window._catState[topic] = {current:0,score:0,total:words.length};
  const shuffled = [...words].sort(()=>Math.random()-0.5);
  window._catState[topic].shuffled = shuffled;
  return `<div class="game-container"><div class="game-header"><h4>📦 Category Sort</h4><span class="game-score" id="cat-score-${topic}">0 / ${words.length}</span></div>
  <p style="color:var(--text-secondary);margin-bottom:1rem">¿Es un adjetivo o un adverbio? Haz clic en la categoría correcta.</p>
  <div class="current-word" id="cat-word-${topic}">${shuffled[0].word}</div>
  <div class="category-boxes">
    <div class="category-box" onclick="categorize('${topic}','adjective')"><h4>Adjective</h4><p>Describes nouns</p></div>
    <div class="category-box" onclick="categorize('${topic}','adverb')"><h4>Adverb</h4><p>Describes verbs</p></div>
  </div>
  <div class="game-feedback" id="cat-fb-${topic}"></div></div>`;
}

function categorize(topic, choice) {
  const state = window._catState[topic];
  if(state.current>=state.total) return;
  const correct = state.shuffled[state.current].category;
  const fb = document.getElementById(`cat-fb-${topic}`);
  if(choice===correct) { state.score++; fb.textContent='¡Correcto! ✓'; fb.style.color='var(--success)'; }
  else { fb.textContent=`Incorrecto. Era: ${correct}`; fb.style.color='var(--error)'; }
  state.current++;
  document.getElementById(`cat-score-${topic}`).textContent=`${state.score} / ${state.total}`;
  if(state.current<state.total) {
    setTimeout(()=>{ document.getElementById(`cat-word-${topic}`).textContent=state.shuffled[state.current].word; fb.textContent=''; },1000);
  } else { setTimeout(()=>{ fb.textContent=`¡Terminaste! Puntuación: ${state.score}/${state.total} 🎉`; fb.style.color='var(--accent-3)'; },1000); }
}

// --- Tense Sort Game ---
function renderTenseSortGame(topic) {
  const sents = CONTENT[topic].game.sentences;
  window._tenseState = window._tenseState||{};
  const shuffled = [...sents].sort(()=>Math.random()-0.5);
  window._tenseState[topic] = {current:0,score:0,total:sents.length,shuffled};
  return `<div class="game-container"><div class="game-header"><h4>⏰ Tense Sorting</h4><span class="game-score" id="tense-score-${topic}">0 / ${sents.length}</span></div>
  <p style="color:var(--text-secondary);margin-bottom:1rem">¿A qué tiempo pertenece esta oración?</p>
  <div class="current-word" id="tense-word-${topic}">"${shuffled[0].text}"</div>
  <div class="category-boxes" style="grid-template-columns:1fr 1fr 1fr">
    <div class="category-box" onclick="sortTense('${topic}','past')"><h4>⬅️ Past</h4></div>
    <div class="category-box" onclick="sortTense('${topic}','present')"><h4>📍 Present</h4></div>
    <div class="category-box" onclick="sortTense('${topic}','future')"><h4>➡️ Future</h4></div>
  </div>
  <div class="game-feedback" id="tense-fb-${topic}"></div></div>`;
}

function sortTense(topic, choice) {
  const state = window._tenseState[topic];
  if(state.current>=state.total) return;
  const correct = state.shuffled[state.current].tense;
  const fb = document.getElementById(`tense-fb-${topic}`);
  if(choice===correct) { state.score++; fb.textContent='¡Correcto! ✓'; fb.style.color='var(--success)'; }
  else { fb.textContent=`Incorrecto. Era: ${correct}`; fb.style.color='var(--error)'; }
  state.current++;
  document.getElementById(`tense-score-${topic}`).textContent=`${state.score} / ${state.total}`;
  if(state.current<state.total) {
    setTimeout(()=>{ document.getElementById(`tense-word-${topic}`).textContent=`"${state.shuffled[state.current].text}"`; fb.textContent=''; },1000);
  } else { setTimeout(()=>{ fb.textContent=`¡Terminaste! Puntuación: ${state.score}/${state.total} 🎉`; fb.style.color='var(--accent-3)'; },1000); }
}

// --- Detective Game ---
function renderDetectiveGame(topic) {
  const scens = CONTENT[topic].game.scenarios;
  window._detState = window._detState||{};
  window._detState[topic] = {current:0,score:0,total:scens.length};
  const s = scens[0];
  return `<div class="game-container"><div class="game-header"><h4>🔍 Detective Game</h4><span class="game-score" id="det-score-${topic}">0 / ${scens.length}</span></div>
  <p style="color:var(--text-secondary);margin-bottom:1rem">Lee la situación y elige el modal correcto para la deducción.</p>
  <div id="det-scenario-${topic}">
    <div class="current-word" style="font-size:1.2rem">${s.situation}<br><small style="color:var(--text-secondary)">Pista: ${s.clue}</small></div>
    <div class="word-chips" style="justify-content:center;margin-top:1rem">${s.options.map((o,i)=>`<span class="word-chip" style="font-size:1.1rem;padding:0.8rem 1.5rem" onclick="detectiveChoice('${topic}',${i})">${o}</span>`).join('')}</div>
  </div>
  <div class="game-feedback" id="det-fb-${topic}"></div></div>`;
}

function detectiveChoice(topic, idx) {
  const state = window._detState[topic];
  if(state.current>=state.total) return;
  const s = CONTENT[topic].game.scenarios[state.current];
  const fb = document.getElementById(`det-fb-${topic}`);
  if(idx===s.answer) { state.score++; fb.textContent='¡Excelente deducción! 🕵️'; fb.style.color='var(--success)'; }
  else { fb.textContent=`No exactamente. La respuesta era: ${s.options[s.answer]}`; fb.style.color='var(--error)'; }
  state.current++;
  document.getElementById(`det-score-${topic}`).textContent=`${state.score} / ${state.total}`;
  if(state.current<state.total) {
    setTimeout(()=>{
      const ns = CONTENT[topic].game.scenarios[state.current];
      document.getElementById(`det-scenario-${topic}`).innerHTML=`
        <div class="current-word" style="font-size:1.2rem">${ns.situation}<br><small style="color:var(--text-secondary)">Pista: ${ns.clue}</small></div>
        <div class="word-chips" style="justify-content:center;margin-top:1rem">${ns.options.map((o,i)=>`<span class="word-chip" style="font-size:1.1rem;padding:0.8rem 1.5rem" onclick="detectiveChoice('${topic}',${i})">${o}</span>`).join('')}</div>`;
      fb.textContent='';
    },1500);
  } else { setTimeout(()=>{ fb.textContent=`¡Caso cerrado! Puntuación: ${state.score}/${state.total} 🎉`; fb.style.color='var(--accent-3)'; },1000); }
}
