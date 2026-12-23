const music=document.querySelector('#music'), original=document.querySelector('#original'), clip=document.querySelector('#clip'), still=document.querySelector('#still');
const playBtn=document.querySelector('#play'), muteBtn=document.querySelector('#mute'), seek=document.querySelector('#seek'), current=document.querySelector('#current'), bar=document.querySelector('#bar'), copy=document.querySelector('#copy'), hint=document.querySelector('#hint');
const scenes=[
{a:0,b:12,type:'still',src:'assets/images/GP010233.webp',title:'Un encuentro<br><em>para recordar</em>',sub:'Un camino compartido. Una emoción que permanece.',eyebrow:'CAPILLA SAN ANTONIO DE PADUA · MATORRALES'},
{a:12,b:22,type:'video',src:'assets/videos/camino-01.mp4',title:'Todo comienza con un deseo.',sub:'La ilusión de estar presentes y compartir algo especial.',eyebrow:'EL CAMINO COMPARTIDO'},
{a:22,b:31,type:'video',src:'assets/videos/espera-01.mp4',title:'Una noche por compartir.',sub:'La espera, el cansancio y la compañía.',eyebrow:'LA ESPERA'},
{a:31,b:41,type:'video',src:'assets/videos/espera-02.mp4',title:'Cada instante nos acercaba.',sub:'La emoción crecía con cada anuncio.',eyebrow:'LA ESPERA'},
{a:41,b:53,type:'video',src:'assets/videos/encuentro-01.mp4',title:'Y finalmente, llegó el momento.',sub:'La expectativa se convirtió en realidad.',eyebrow:'EL ENCUENTRO'},
{a:53,b:63,type:'video',src:'assets/videos/encuentro-02.mp4',title:'Ser parte de algo inolvidable.',sub:'Un instante compartido que queda en el corazón.',eyebrow:'EL ENCUENTRO'},
{a:63,b:71,type:'video',src:'assets/videos/encuentro-03.mp4',title:'Hay momentos que simplemente se viven.',sub:'Y que el corazón guarda para siempre.',eyebrow:'EL ENCUENTRO'},
{a:71,b:86,type:'video',src:'assets/videos/papa-audio-fragment.mp4',title:'Un encuentro para guardar.',sub:'El sonido original de aquel día acompaña este recuerdo.',eyebrow:'EL ENCUENTRO'},
{a:86,b:126,type:'still',src:'assets/images/GP010238.webp',title:'Hoy queremos quedarnos<br>con todo lo compartido.',sub:'Con cada paso del camino y cada emoción de aquella espera.',eyebrow:'UN RECUERDO COMPARTIDO'},
{a:126,b:166,type:'still',src:'assets/images/GP010244.webp',title:'Porque los grandes encuentros<br>pasan…',sub:'Pero los recuerdos permanecen.',eyebrow:'GRACIAS'},
{a:166,b:206,type:'still',src:'assets/images/GP010245.webp',title:'Gracias por caminar juntos.',sub:'Gracias por compartir este camino de fe.',eyebrow:'CAPILLA SAN ANTONIO DE PADUA'},
{a:206,b:241,type:'still',src:'assets/images/GP010234.webp',title:'Un encuentro<br><em>para recordar</em>',sub:'Capilla San Antonio de Padua · Matorrales',eyebrow:'GRACIAS'}
];
let active=-1,playing=false;
const originalStart=71, originalEnd=229;
original.volume=0.88; music.volume=0.42;
function syncOriginal(t){
 if(!playing||t<originalStart||t>=originalEnd){original.pause();return;}
 const target=t-originalStart;
 if(Math.abs(original.currentTime-target)>0.65) original.currentTime=target;
 if(original.paused) original.play().catch(()=>{});
}
function fmt(t){let m=Math.floor(t/60),s=Math.floor(t%60);return String(m).padStart(2,'0')+':'+String(s).padStart(2,'0')}
function sceneAt(t){return scenes.findIndex(s=>t>=s.a&&t<s.b)}
function update(t){
 t=Math.max(0,Math.min(241,t));seek.value=t;current.textContent=fmt(t);bar.style.width=(t/241*100)+'%';
 const idx=sceneAt(t);if(idx!==active&&idx>=0){active=idx;const s=scenes[idx];copy.innerHTML=`<p class="eyebrow">${s.eyebrow}</p><h1>${s.title}</h1><p class="sub">${s.sub}</p>`;
 if(s.type==='video'){still.classList.remove('show');clip.pause();clip.src=s.src;clip.currentTime=0;clip.muted=false;clip.classList.add('show');clip.muted=true;if(playing)clip.play().catch(()=>{});}
 else{clip.pause();clip.classList.remove('show');still.src=s.src;still.classList.add('show');}
 }
 if(idx===7){hint.textContent='Audio original del registro del encuentro.'}else{hint.textContent=playing?'Reproduciendo el recuerdo…':'Presioná reproducir para continuar.'}
}
function toggle(){if(!playing){playing=true;music.currentTime=Number(seek.value);music.play().catch(()=>{});syncOriginal(Number(seek.value));playBtn.textContent='Ⅱ';let i=sceneAt(Number(seek.value));if(i>=0&&scenes[i].type==='video')clip.play().catch(()=>{});}else{playing=false;music.pause();original.pause();clip.pause();playBtn.textContent='▶'} }
playBtn.addEventListener('click',toggle);
muteBtn.addEventListener('click',()=>{music.muted=!music.muted;muteBtn.textContent=music.muted?'×':'♫'});
seek.addEventListener('input',()=>{music.currentTime=Number(seek.value);update(Number(seek.value));if(playing)syncOriginal(Number(seek.value));if(playing){let i=sceneAt(Number(seek.value));if(i>=0&&scenes[i].type==='video')clip.play().catch(()=>{});}});
music.addEventListener('timeupdate',()=>{update(music.currentTime);syncOriginal(music.currentTime);if(music.currentTime>=241){music.pause();original.pause();clip.pause();playing=false;playBtn.textContent='▶'}});
music.addEventListener('ended',()=>{playing=false;original.pause();playBtn.textContent='▶';clip.pause();update(0)});
clip.addEventListener('ended',()=>{clip.classList.remove('show')});
update(0);
