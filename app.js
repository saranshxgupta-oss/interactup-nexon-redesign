(() => {"use strict";
const roles={all:"Everyone",students:"Students",professionals:"Young professionals",colleges:"Colleges",companies:"Companies",builders:"Communities & builders"};
const categories={all:"All interests",skills:"Skills & stage",career:"Career & networking",projects:"Projects & startups",community:"Community & global"};
const items=[
{id:"student",title:"Core Student Community",cat:"skills",roles:["students","colleges"],desc:"Build confidence through speaking, mock interviews and peer learning."},
{id:"fluency",title:"Fluency & Weekend Sessions",cat:"skills",roles:["students","professionals"],desc:"Explore practice-based speaking, debates and interpersonal skill circles."},
{id:"theatre",title:"Theatre Group",cat:"skills",roles:["students","builders"],desc:"Develop storytelling, expression and stage presence with peers."},
{id:"professional",title:"InteractUp Professionals",cat:"career",roles:["professionals","companies","students"],desc:"Connect with professionals across different domains and explore career conversations."},
{id:"branding",title:"LinkedIn Personal Branding",cat:"career",roles:["students","professionals"],desc:"Explore stronger professional profiles, visibility and feedback."},
{id:"mind",title:"Mind Nutrients",cat:"career",roles:["students","professionals","builders"],desc:"Discover the official site's hard-skill learning themes, including business strategy and AI."},
{id:"inspire",title:"InspireTalk",cat:"career",roles:["students","professionals","companies","builders"],desc:"Explore InteractUp's leadership and industry speaker initiative."},
{id:"live",title:"Live Projects",cat:"projects",roles:["students","professionals","colleges","companies"],desc:"Discover practical industry work and research-oriented project tracks."},
{id:"blueprint",title:"Blueprint Syndicate",cat:"projects",roles:["students","professionals","builders","companies"],desc:"Connect around idea testing, collaboration and early concepts."},
{id:"startup",title:"Start-Up Group",cat:"projects",roles:["builders","students","professionals","companies"],desc:"Explore the entrepreneurial community, exposure and pitching themes."},
{id:"campus",title:"Campus chapter pathways",cat:"projects",roles:["colleges","companies","students"],desc:"Discover educational collaboration, student exposure and campus initiatives."},
{id:"connect",title:"Connect Circle",cat:"community",roles:["students","professionals","builders"],desc:"Find a supportive space for peer interaction and belonging."},
{id:"social",title:"InteractUp Social",cat:"community",roles:["students","colleges","builders"],desc:"Explore the community service and social impact programme."},
{id:"global",title:"InteractUp International",cat:"community",roles:["students","professionals","colleges","builders"],desc:"Explore international youth exchanges and global conversations."}
];
const official="https://interactup.in/";
const $=id=>document.getElementById(id);
const make=(name,cls,text)=>{const el=document.createElement(name);if(cls)el.className=cls;if(text!==undefined)el.textContent=text;return el};
let role="all",category="all";
let saved=new Set();try{const parsed=JSON.parse(localStorage.getItem("nexon-interactup-saved-v1")||"[]");if(Array.isArray(parsed))saved=new Set(parsed.filter(id=>items.some(x=>x.id===id)))}catch(e){}
const saveState=()=>{try{localStorage.setItem("nexon-interactup-saved-v1",JSON.stringify([...saved]))}catch(e){}};
function buildFilters(holder,values,selected,onClick){const root=$(holder);root.replaceChildren();Object.entries(values).forEach(([key,label])=>{const b=make("button","filter",label);b.type="button";b.dataset.value=key;b.setAttribute("aria-pressed",String(key===selected));b.addEventListener("click",()=>onClick(key));root.append(b)})}
function markFilters(){for(const [holder,selected] of [["role-options",role],["category-options",category]])$(holder).querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.value===selected)))}
function render(){
markFilters();
const q=$("search").value.toLowerCase().trim(),only=$("saved-only").checked;
const match=items.filter(x=>(role==="all"||x.roles.includes(role))&&(category==="all"||x.cat===category)&&(!only||saved.has(x.id))&&(!q||[x.title,x.desc,categories[x.cat],...x.roles.map(r=>roles[r])].join(" ").toLowerCase().includes(q)));
$("results").textContent=match.length+" initiative"+(match.length===1?"":"s");
$("saved-count").textContent=String(saved.size);
$("cards").replaceChildren();$("no-results").hidden=match.length>0;
for(const x of match){const card=make("article","card");const top=make("div","card-top");const tag=make("span","category-tag",categories[x.cat]);tag.dataset.cat=x.cat;const btn=make("button","save",saved.has(x.id)?"♥":"♡");btn.type="button";btn.setAttribute("aria-label",(saved.has(x.id)?"Remove ":"Save ")+x.title);btn.setAttribute("aria-pressed",String(saved.has(x.id)));btn.addEventListener("click",()=>{if(saved.has(x.id))saved.delete(x.id);else saved.add(x.id);saveState();render();const same=document.querySelector('[data-id="'+x.id+'"] .save');if(same)same.focus()});top.append(tag,btn);card.dataset.id=x.id;const link=make("a","card-link","View official information ↗");link.href=official;link.target="_blank";link.rel="noopener";link.setAttribute("aria-label","View official information about "+x.title+" on InteractUp's site");card.append(top,make("h3","",x.title),make("p","",x.desc),link);$("cards").append(card)}
}
buildFilters("role-options",roles,role,v=>{role=v;render()});
buildFilters("category-options",categories,category,v=>{category=v;render()});
function reset(){role="all";category="all";$("search").value="";$("saved-only").checked=false;render()}
$("reset").addEventListener("click",reset);$("clear-empty").addEventListener("click",reset);$("search").addEventListener("input",render);$("saved-only").addEventListener("change",render);
document.querySelectorAll(".pathway").forEach(btn=>btn.addEventListener("click",()=>{reset();role=btn.dataset.role;render();document.querySelector("#explore").scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}));
$("nav-toggle").addEventListener("click",()=>{const on=$("main-nav").classList.toggle("open");$("nav-toggle").setAttribute("aria-expanded",String(on))});
$("main-nav").querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{$("main-nav").classList.remove("open");$("nav-toggle").setAttribute("aria-expanded","false")}));
render();
// The self-directed timer never accesses a microphone or transmits information.
const prompts=["What everyday problem would you like to solve?","Tell us about a skill you wish you had learned earlier.","What makes a community feel welcoming?","Describe a project you would build with three friends.","What is a small change that could improve your campus?","Explain an idea that changed your perspective."];
let promptIndex=0,remaining=30,deadline=0,interval=null;
function draw(){ $("time").textContent=String(remaining);$("timer-ring").style.setProperty("--angle",((30-remaining)*12)+"deg") }
function stop(){if(interval!==null){clearInterval(interval);interval=null} }
function resetTimer(){stop();remaining=30;draw();$("timer-status").textContent="Ready";$("start-timer").textContent="Start practice";$("start-timer").disabled=false;$("new-prompt").disabled=false;$("timer-message").textContent="Take your time. There is no score."}
function tick(){remaining=Math.max(0,Math.ceil((deadline-Date.now())/1000));draw();if(remaining===0){stop();$("timer-status").textContent="Complete";$("timer-message").textContent="Practice complete! Reflect on one thing that went well, and one to improve.";$("start-timer").textContent="Practice again";$("start-timer").disabled=false;$("new-prompt").disabled=false}}
$("start-timer").addEventListener("click",()=>{resetTimer();deadline=Date.now()+30000;$("timer-status").textContent="Speaking";$("timer-message").textContent="Speak aloud or silently rehearse your response.";$("start-timer").disabled=true;$("new-prompt").disabled=true;interval=setInterval(tick,100)});
$("new-prompt").addEventListener("click",()=>{resetTimer();promptIndex=(promptIndex+1)%prompts.length;$("prompt").textContent=prompts[promptIndex]});
$("reset-timer").addEventListener("click",resetTimer);
// Local draft builder: no submissions, network requests or hidden personal data storage.
$("collab-form").addEventListener("submit",event=>{event.preventDefault();if(!$("collab-form").reportValidity())return;const kind=$("kind").value,org=$("organisation").value.trim(),idea=$("idea").value.trim();if(!org||!idea){$("draft-status").textContent="Please enter a name and idea.";return}$("draft").value="Hello InteractUp team,\n\nI'm reaching out on behalf of "+org+" to explore a "+kind.toLowerCase()+" opportunity.\n\n"+idea+"\n\nCould you share the relevant next steps, availability, and requirements? Thank you."; $("draft-area").hidden=false;$("draft-status").textContent="Nothing has been sent. Review your draft, then contact InteractUp through their official channels.";$("draft").focus()});
$("copy").addEventListener("click",async()=>{try{await navigator.clipboard.writeText($("draft").value);$("draft-status").textContent="Draft copied. Nothing was sent."}catch(e){$("draft").focus();$("draft").select();$("draft-status").textContent="Draft selected. Press Ctrl+C or use your device's copy command."}});
$("download").addEventListener("click",()=>{const blob=new Blob([$("draft").value],{type:"text/plain"});const url=URL.createObjectURL(blob);const a=make("a");a.href=url;a.download="interactup-introduction.txt";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);$("draft-status").textContent="Your draft is ready as a local text download. Nothing was sent."});
})();