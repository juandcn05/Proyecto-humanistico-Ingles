// ===== RENDER FUNCTIONS =====
function renderReading(topic) {
  const d = CONTENT[topic].reading;
  return `<h4 style="color:var(--accent-3);margin-bottom:1rem">📖 ${d.title}</h4>
  <div class="reading-passage">${d.text.replace(/\n/g,'<br>')}</div>
  <div class="comprehension-section"><h4>Comprensión Lectora</h4>
  ${d.questions.map((q,i) => `<div class="writing-exercise">
    <div class="quiz-q-text">${i+1}. ${q.q}</div>
    <div class="quiz-options">${q.opts.map((o,j) => `<button class="quiz-opt-btn" onclick="checkQuizBtn(this,${j===q.answer})">${o}</button>`).join('')}</div>
  </div>`).join('')}</div>`;
}

function renderListening(topic) {
  const items = CONTENT[topic].listening;
  return `<h4 style="color:var(--accent-3);margin-bottom:1rem">🎧 Listening Exercises</h4>
  <p style="color:var(--text-secondary);margin-bottom:1rem">Presiona ▶ para escuchar. Luego responde la pregunta.</p>
  ${items.map((item,i) => `<div class="listening-exercise">
    <div class="audio-controls">
      <button class="play-btn" onclick="playTTS('${item.text.replace(/'/g,"\\'")}')">▶</button>
      <span class="audio-label">Audio ${i+1} — Escucha con atención</span>
    </div>
    <div class="quiz-q-text" style="font-size:1rem">${item.question}</div>
    <div class="quiz-options">${item.opts.map((o,j) => `<button class="quiz-opt-btn" onclick="checkQuizBtn(this,${j===item.answer})">${o}</button>`).join('')}</div>
  </div>`).join('')}`;
}

function renderSpeaking(topic) {
  const phrases = CONTENT[topic].speaking;
  return `<h4 style="color:var(--accent-3);margin-bottom:1rem">🎤 Speaking Practice</h4>
  <p style="color:var(--text-secondary);margin-bottom:1rem">Escucha la frase, luego presiona el micrófono e intenta repetirla. Usa Chrome o Edge para mejor compatibilidad.</p>
  ${phrases.map((p,i) => `<div class="speaking-exercise" id="speak-${topic}-${i}">
    <div class="audio-controls" style="justify-content:center">
      <button class="play-btn" onclick="playTTS('${p.replace(/'/g,"\\'")}')">🔊</button>
      <span class="audio-label">Escuchar modelo</span>
    </div>
    <div class="speak-target">"${p}"</div>
    <button class="mic-btn" onclick="startSpeaking('${p.replace(/'/g,"\\'")}','speak-res-${topic}-${i}',this)">🎤</button>
    <div class="speak-result" id="speak-res-${topic}-${i}"></div>
  </div>`).join('')}`;
}

function renderWriting(topic) {
  const exs = CONTENT[topic].writing;
  return `<h4 style="color:var(--accent-3);margin-bottom:1rem">✍️ Writing Exercises</h4>
  ${exs.map((ex,i) => `<div class="writing-exercise">
    <div class="writing-prompt">${ex.prompt}</div>
    <input class="writing-input" id="write-${topic}-${i}" placeholder="Escribe tu respuesta aquí...">
    <button class="check-btn" onclick="checkWriting('${topic}',${i})">Verificar ✓</button>
    <div class="writing-feedback" id="write-fb-${topic}-${i}"></div>
  </div>`).join('')}`;
}

function renderGames(topic) {
  const g = CONTENT[topic].game;
  if(g.type==="memory") return renderMemoryGame(topic);
  if(g.type==="scramble") return renderScrambleGame(topic);
  if(g.type==="category") return renderCategoryGame(topic);
  if(g.type==="tense_sort") return renderTenseSortGame(topic);
  if(g.type==="detective") return renderDetectiveGame(topic);
  return '<p>Game coming soon!</p>';
}

function renderTests(topic) {
  const qs = CONTENT[topic].tests;
  return `<div class="quiz-container" id="test-${topic}">
    <div class="quiz-progress"><span id="test-prog-${topic}">1 / ${qs.length}</span>
      <div class="quiz-progress-bar"><div class="quiz-progress-fill" id="test-bar-${topic}" style="width:${100/qs.length}%"></div></div>
      <span class="game-score" id="test-score-${topic}">0 ✓</span>
    </div>
    <div id="test-body-${topic}"></div>
  </div>`;
}
