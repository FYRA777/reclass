(()=>{
const stages = [
  ["Discover our starting point.","I’d start with a short English task and listen to what students enjoy, what they do well and what feels hard. Then we’d choose a story or interest to explore together.","First English task, one interest, one strength and one difficulty per learner."],
  ["Explore the world.","We’d find out where the chosen interest comes from and read or listen to a short source. I’d show the class how to talk about what we notice in English.","Two source details and guided language practice."],
  ["Connect here and there.","We’d compare the story with life in our community, practise questions about routines and share one verified cultural fact and one personal fact in English.","One verified cultural fact, one respectful local comparison and one personal fact in English."],
  ["Remix the learning.","Each learner would think of something that helped them practise. The group would use its strengths to develop one simple strategy for the shared English goal.","One simple strategy for the English goal."],
  ["Try it. Improve it.","A classmate would practise with the strategy and then ask or answer a fresh question independently. We’d listen to their feedback and improve one part together.","A fresh question or answer, peer feedback and one change."],
  ["Share what works.","Each learner would do a comparable individual English task with new examples and share one strategy that helped. We’d talk about how sharing that strategy can give someone else a fair chance to practise.","Final English assessment, one shared strategy and a reflection on fair access to learning and SDG 4."]
];
const interests={
 "music":{"name":"Bad Bunny","place":"PUERTO RICO × COLOMBIA","title":"From Vega Baja to Turbaco.","world":"If Bad Bunny wins the class vote, our first stop would not be a song. It would be Puerto Rico, a Caribbean territory of the United States. We would locate it alongside Colombia and discover what language, music and Caribbean life have in common—and what makes each community different.","community":"From Puerto Rico, we zoom into Vega Baja. Its Fiestas de Pueblo bring music and food into public spaces. Back in Turbaco, we can compare the festivities honouring Santa Catalina de Alejandría with what our own families actually celebrate. Suddenly, the English has a context.","interest":"Now Bad Bunny enters the story: the artist grew up in Vega Baja. A short adapted profile and a suitable source about his music would give us real examples of what he does. I would model present simple questions rather than invent his private routine.","self":"The journey ends with the most important person in the room: the learner. We would map our own day, ask when a partner gets up, goes to school or listens to music, and compare answers using do/does and time expressions.","question":"What does Bad Bunny do? What time do you listen to music?","fact":"Bad Bunny makes music and comes from Puerto Rico.","personal":"I listen to music after school. I get up at six.","exchange":"Imagine a student who loves rhythm but sometimes mixes up do and does. They discover that an original question-and-answer chant helps them remember the structure. They share it with a peer, who tries a new question without the chant and explains what helped. Together, they refine the idea.","sources":[["Vega Baja municipality · Bad Bunny","https://vegabaja.gov.pr/vb/vega-baja-se-une-a-la-celebracion-del-pais-por-los-triunfos-en-los-grammys-del-vegabajeno-bad-bunny/"],["Discover Puerto Rico · Vega Baja","https://www.discoverpuertorico.com/regions/north/vega-baja"],["Discover Puerto Rico · Fiestas de Pueblo","https://www.discoverpuertorico.com/index.php/event/fiestas-de-pueblo-en-vega-baja/2783"],["Alcaldía de Turbaco · Fiestas y celebraciones","https://www.turbaco-bolivar.gov.co/MiMunicipio/Paginas/Fiestas-y-Celebraciones.aspx"]],"portrait":{"file":"bad-bunny-illustration.png","label":"Bad Bunny","alt":"Illustration of Bad Bunny wearing glasses and piercings"}},
 "series":{"name":"One Piece","place":"JAPAN × COLOMBIA","title":"From Kumamoto to Turbaco.","world":"If the class votes for One Piece, we begin in Japan rather than on a fictional ship. Together we locate Japan and Colombia and explore how stories, languages and imagination travel between cultures.","community":"In Kumamoto, One Piece has a connection to a real recovery project. We can compare that community initiative with ways people in Turbaco share stories, art and mutual support. The story becomes a way to understand real communities.","interest":"We meet Eiichiro Oda, the manga creator from Kumamoto, and the world of Luffy, portrayed by Iñaki Godoy in the live-action series. A suitable excerpt would help us talk about fictional actions in English, while keeping them separate from real Japanese daily life.","self":"Then our learners become the protagonists. They compare the character's activities with their own day: what they read, watch, study or do after class. We practise do/does through questions that let us get to know each other.","question":"What does Luffy do in the story? What do you do after class?","fact":"Eiichiro Oda comes from Kumamoto. He creates manga.","personal":"I read stories at home. I study English in the afternoon.","exchange":"A student who enjoys drawing turns the question structure into a three-panel storyboard. A peer uses it to ask their own question, then tries another without the drawings. Their feedback tells us whether the storyboard actually helped.","sources":[["Kumamoto Prefecture · One Piece recovery project","https://www.pref.kumamoto.jp/soshiki/208/133195.html"],["Netflix Tudum · creator interview","https://www.netflix.com/tudum/articles/what-is-one-piece"]],"portrait":{"file":"luffy-illustration.png","label":"Monkey D. Luffy","alt":"Illustration of Luffy in a straw hat and red vest"}},
 "sport":{"name":"Cristiano Ronaldo (CR7)","place":"PORTUGAL × COLOMBIA","title":"From Funchal to Turbaco.","world":"If football wins the vote, Portugal is our first stop. We would locate it alongside Colombia and explore how sport connects communities across languages and cultures, without assuming everyone enjoys football.","community":"We zoom into Funchal, on the Portuguese island of Madeira, where Cristiano Ronaldo grew up. The CR7 Museum celebrates his sporting journey. Back in Turbaco, we can compare the ways our own community celebrates sport, keeps active and spends time together, including interests beyond football.","interest":"Now we meet Cristiano Ronaldo through his published interview about growing up in Madeira and pursuing football. His hometown and profession give us real vocabulary and present simple examples; a clearly fictional training schedule helps us practise routines without assuming we know his private day.","self":"The focus shifts to each student. A student who plays football or volleyball can interview a partner about when they practise, go to school and rest. We compare their own routines and practise do/does, whether they play a sport or enjoy something different.","question":"Does Cristiano Ronaldo play football? What time do you practise volleyball?","fact":"Cristiano Ronaldo comes from Funchal, Portugal. He plays football.","personal":"I play volleyball after school. I practise on Tuesdays and Thursdays.","exchange":"A volleyball fan creates a simple passing game for asking and answering questions. A peer can also use cards, then answers a fresh question independently. They discuss what helped.","sources":[["UEFA · Cristiano Ronaldo on his childhood and Portugal","https://www.uefa.com/uefaeuro/history/news/0253-0d816dccc235-61cf66bf2c76-1000--cristiano-ronaldo-on-fate-childhood-and-portugal/"],["Visit Madeira · CR7 Museum in Funchal","https://visitmadeira.com/en/what-to-do/culture-passionates/heritage/museums/cr7-museum"]],"portrait":{"file":"cr7-illustration.png","label":"Cristiano Ronaldo (CR7)","alt":"Illustration of Cristiano Ronaldo in a black Real Madrid jacket"}},
 "creator":{"name":"Carlos Torres","place":"COLOMBIA × THE WORLD","title":"From Barranquilla to Turbaco.","world":"What if the students vote for La Reina del Flow? Our first stop would be Colombia and the way its stories travel beyond national borders. Through a Colombian television production with an international audience, we could explore how music, language and identity connect people from different places.","community":"We zoom into Barranquilla, the city where Carlos Torres was born. Its Carnival offers a real example of how music and traditions bring communities together. Back in Turbaco, we would compare that celebration with our own local festivities and ask how our families spend their time on special occasions.","interest":"Now Carlos Torres enters the story. We would discover the Colombian actor and Charly Flow, the fictional singer he plays in La Reina del Flow. A short, age-appropriate profile or excerpt gives us real English practice: describing the actor's documented work and the character's actions, without confusing fiction with real life.","self":"Then the learners become the protagonists. What do they do before school? Do they sing, watch series or listen to music? What time do they help at home? We would use their own routines to practise present simple, do/does and time expressions.","question":"What does Carlos Torres do? What do you do after school?","fact":"Carlos Torres comes from Barranquilla. He plays Charly Flow in La Reina del Flow.","personal":"I watch a series with my family. I listen to music after school.","exchange":"A learner who likes acting rehearses a short interview as a fictional character. A classmate rehearses too, then answers a new question about their own life independently.","sources":[["Caracol TV · Carlos Torres as Charly Flow","https://www.caracoltv.com/la-reina-del-flow/personajes/charly-flow"],["Colombia Travel · Barranquilla Carnival","https://colombia.travel/en/barranquilla/carnival-barranquilla"],["Actor & Manager · Carlos Torres","https://www.actorandmanager.com/carlos-torres/"]],"portrait":{"file":"carlos-torres-illustration.png","label":"Carlos Torres","alt":"Illustration of Carlos Torres as Charly Flow with a neck tattoo"}}
};
const learningExchanges = {
  "music": {
    "challenge": "I sometimes confuse do and does when I ask questions.",
    "strength": "I love music and rhythm.",
    "strategy": "I use a simple rhythm to remember the order of words in a question.",
    "test": "My classmate practices with the rhythm and then creates a new question without my help. We talk about what worked."
  },
  "series": {
    "challenge": "I find it difficult to put words in the correct order.",
    "strength": "I enjoy drawing and telling stories.",
    "strategy": "I draw three comic panels to help me remember the parts of a question.",
    "test": "My classmate uses my drawings to understand the structure and then creates a new question independently."
  },
  "sport": {
    "challenge": "I find it difficult to answer questions in English without preparation.",
    "strength": "I enjoy playing volleyball.",
    "strategy": "I create a simple passing game where we ask and answer questions in English. We can also play with cards if physical movement is not possible.",
    "test": "My classmate practices with me and then answers a new question independently. We discuss what helped."
  },
  "creator": {
    "challenge": "I feel nervous when I speak English.",
    "strength": "I enjoy acting and watching series.",
    "strategy": "I practice a short interview as a fictional character before talking about my own life.",
    "test": "My classmate rehearses with me and then answers a new personal question independently."
  }
};

const exchangeFields = document.querySelectorAll('[data-exchange-field]');

function showLearningExchange(interestKey) {
  const exchange = learningExchanges[interestKey];
  for (const field of exchangeFields) {
    field.textContent = exchange[field.dataset.exchangeField];
  }
}

const support={visual:["What time do you get up?","Look at the clock. Say the time in English.","I get up at six."],frame:["Does she go to school at seven?","Use the sentence frame: Yes, she ____. / No, she ____.","Yes, she does."],answer:["Ask your partner about a daily routine.","Make your own WH or Yes/No question. Then listen and respond.","What time do you go to school?"]};
function activate(buttons,button,panel){buttons.forEach(b=>{b.setAttribute('aria-selected',String(b===button));b.tabIndex=b===button?0:-1});panel.setAttribute('aria-labelledby',button.id)}
function wire(selector,callback){const buttons=[...document.querySelectorAll(selector)];buttons.forEach((b,i)=>{b.tabIndex=i===0?0:-1;b.addEventListener('click',()=>callback(buttons,b));b.addEventListener('keydown',e=>{let n;if(e.key==='ArrowRight')n=(i+1)%buttons.length;else if(e.key==='ArrowLeft')n=(i+buttons.length-1)%buttons.length;else if(e.key==='Home')n=0;else if(e.key==='End')n=buttons.length-1;else return;e.preventDefault();buttons[n].focus();callback(buttons,buttons[n])})})}
wire('[data-step]',(buttons,b)=>{const i=Number(b.dataset.step),s=stages[i];activate(buttons,b,document.querySelector('#stage-panel'));document.querySelector('#stage-number').textContent=String(i+1).padStart(2,'0');document.querySelector('#stage-title').textContent=s[0];document.querySelector('#stage-task').textContent=s[1];document.querySelector('#stage-evidence').textContent=s[2]});
wire('[data-interest]',(buttons,b)=>{const v=interests[b.dataset.interest],p=document.querySelector('#interest-panel');if(!v)return;activate(buttons,b,p);
 showLearningExchange(b.dataset.interest);
 ['place','title','world','community','interest','self','question','fact','personal','exchange'].forEach(key=>document.getElementById('interest-'+key).textContent=v[key]);
 const portrait = document.getElementById('interest-portrait');
 portrait.alt = v.portrait.alt;
 portrait.src = 'assets/portraits/' + v.portrait.file;
 document.getElementById('interest-portrait-label').textContent = v.portrait.label;
 const source=document.getElementById('interest-sources');source.replaceChildren();v.sources.forEach(([label,url],i)=>{if(i)source.append(document.createTextNode(' · '));const l=document.createElement('a');l.href=url;l.target='_blank';l.rel='noopener noreferrer';l.textContent=label;source.append(l)});});
wire('[data-support]',(buttons,b)=>{const s=support[b.dataset.support],p=document.querySelector('#practice-panel');activate(buttons,b,p);p.dataset.mode=b.dataset.support;document.querySelector('#practice-question').textContent=s[0];document.querySelector('#practice-hint').textContent=s[1];document.querySelector('#practice-example').textContent=s[2]});
const heroRemix = document.getElementById('mascot-trigger');
if (heroRemix) {
  heroRemix.addEventListener('click', () => {
    const isOpen = heroRemix.getAttribute('aria-expanded') === 'true';
    heroRemix.setAttribute('aria-expanded', String(!isOpen));
  });
  heroRemix.addEventListener('keydown', event => {
    if (event.key === 'Escape') heroRemix.setAttribute('aria-expanded', 'false');
  });
  document.addEventListener('click', event => {
    if (!heroRemix.contains(event.target)) heroRemix.setAttribute('aria-expanded', 'false');
  });
}

const remixSpots = [...document.querySelectorAll('.remix-spot')];
let activeRemix = null;
let pinnedRemix = false;

function closeRemix() {
  if (!activeRemix) return;
  activeRemix.querySelector('button').setAttribute('aria-expanded', 'false');
  activeRemix.querySelector('button').removeAttribute('aria-describedby');
  activeRemix.querySelector('.section-remix-note').hidden = true;
  activeRemix = null;
  pinnedRemix = false;
}

function openRemix(spot) {
  if (activeRemix === spot) return;
  closeRemix();
  const button = spot.querySelector('button');
  const note = spot.querySelector('.section-remix-note');
  note.hidden = false;
  button.setAttribute('aria-describedby', note.id);
  button.setAttribute('aria-expanded', 'true');
  activeRemix = spot;
}

for (const spot of remixSpots) {
  const button = spot.querySelector('button');
  spot.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse') openRemix(spot);
  });
  spot.addEventListener('pointerleave', event => {
    if (event.pointerType === 'mouse' && activeRemix === spot && !pinnedRemix &&
        !button.matches(':focus-visible')) closeRemix();
  });
  button.addEventListener('focus', () => {
    if (button.matches(':focus-visible')) openRemix(spot);
  });
  button.addEventListener('blur', () => {
    if (activeRemix === spot && !pinnedRemix) closeRemix();
  });
  button.addEventListener('click', () => {
    if (activeRemix === spot && pinnedRemix) {
      closeRemix();
      return;
    }
    openRemix(spot);
    pinnedRemix = true;
  });
}
document.addEventListener('click', event => {
  if (activeRemix && !activeRemix.contains(event.target)) closeRemix();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeRemix();
});
})();
