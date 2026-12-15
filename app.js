const STORAGE_KEY = "ai-art-gallery-studio-v1";
const TASKS = ["Story & script","Character design","Scene / image generation","Animation","Voiceover & music","Editing & thumbnail","YouTube details & upload"];
let episodes = loadEpisodes();
const $ = (id) => document.getElementById(id);
function loadEpisodes(){try{return JSON.parse(localStorage.getItem(STORAGE_KEY)||"[]")}catch{return []}}
function persist(){localStorage.setItem(STORAGE_KEY,JSON.stringify(episodes));render()}
function uid(){return "ep-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,7)}
function escapeHtml(value=""){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function toast(message){const el=$("toast");el.textContent=message;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2300)}
function completedCount(ep){return (ep.tasks||[]).filter(Boolean).length}
function render(){
  $("totalCount").textContent=episodes.length;
  $("activeCount").textContent=episodes.filter(e=>completedCount(e)<TASKS.length).length;
  $("readyCount").textContent=episodes.filter(e=>completedCount(e)===TASKS.length).length;
  $("episodeCount").textContent=episodes.length+" episode"+(episodes.length===1?"":"s");
  const list=$("episodeList");
  if(!episodes.length){list.innerHTML='<div class="empty-state"><span>✧</span><h3>Your first episode starts here</h3><p>Create an episode brief to organize its story and production tasks.</p><button class="button button-primary" id="emptyNew">Create episode</button></div>';$("emptyNew").addEventListener("click",()=>{clearForm();$("briefPanel").scrollIntoView({behavior:"smooth"})});return}
  list.innerHTML=episodes.map(ep=>{
    const done=completedCount(ep),pct=Math.round(done/TASKS.length*100);
    return '<article class="episode-card"><div class="episode-top"><div><h3>'+escapeHtml(ep.title)+'</h3><p>'+escapeHtml(ep.story||"No story notes yet")+'</p></div><span class="count-pill">'+pct+'%</span></div><div class="episode-meta">'+escapeHtml(ep.language)+' · '+escapeHtml(ep.format)+' · '+done+'/'+TASKS.length+' tasks</div><div class="task-list">'+TASKS.map((task,i)=>'<label class="task-row"><input type="checkbox" data-task="'+i+'" data-id="'+ep.id+'" '+((ep.tasks||[])[i]?"checked":"")+'> '+escapeHtml(task)+'</label>').join("")+'</div><div class="episode-actions"><button class="small-btn" data-edit="'+ep.id+'">Edit brief</button><button class="small-btn" data-export="'+ep.id+'">Export JSON</button><button class="small-btn danger" data-delete="'+ep.id+'">Delete</button></div></article>'
  }).join("");
  list.querySelectorAll("[data-task]").forEach(el=>el.addEventListener("change",()=>{const ep=episodes.find(x=>x.id===el.dataset.id);if(ep){ep.tasks[Number(el.dataset.task)]=el.checked;persist()}}));
  list.querySelectorAll("[data-edit]").forEach(el=>el.addEventListener("click",()=>editEpisode(el.dataset.edit)));
  list.querySelectorAll("[data-delete]").forEach(el=>el.addEventListener("click",()=>{if(confirm("Delete this episode brief?")){episodes=episodes.filter(x=>x.id!==el.dataset.delete);persist();toast("Episode deleted")}}));
  list.querySelectorAll("[data-export]").forEach(el=>el.addEventListener("click",()=>{const ep=episodes.find(x=>x.id===el.dataset.export);download(ep.title.replace(/[^a-z0-9]+/gi,"-").toLowerCase()+"-brief.json",JSON.stringify(ep,null,2),"application/json")}));
}
function clearForm(){ $("episodeForm").reset();$("episodeId").value="";$("formHeading").textContent="Create an episode brief"}
function editEpisode(id){const ep=episodes.find(x=>x.id===id);if(!ep)return;$("episodeId").value=ep.id;for(const key of ["title","audience","language","format","story","characters","visual","youtubeNotes"])$(key).value=ep[key]||"";$("formHeading").textContent="Edit episode brief";$("briefPanel").scrollIntoView({behavior:"smooth"})}
$("episodeForm").addEventListener("submit",e=>{e.preventDefault();const id=$("episodeId").value;const previous=episodes.find(x=>x.id===id);const ep={id:id||uid(),title:$("title").value.trim(),audience:$("audience").value,language:$("language").value,format:$("format").value,story:$("story").value.trim(),characters:$("characters").value.trim(),visual:$("visual").value.trim(),youtubeNotes:$("youtubeNotes").value.trim(),tasks:previous?.tasks||[],updatedAt:new Date().toISOString()};if(!ep.title){toast("Please add an episode title");return}if(previous)episodes=episodes.map(x=>x.id===id?ep:x);else episodes.unshift(ep);persist();clearForm();toast("Episode brief saved on this device")});
$("newEpisode").addEventListener("click",()=>{clearForm();$("briefPanel").scrollIntoView({behavior:"smooth"})});
$("clearForm").addEventListener("click",clearForm);
function download(name,data,type){const blob=new Blob([data],{type});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download=name;a.click();URL.revokeObjectURL(url)}
$("exportAll").addEventListener("click",()=>download("ai-art-gallery-workspace.json",JSON.stringify({brand:"AI Art Gallery",exportedAt:new Date().toISOString(),episodes},null,2),"application/json"));
render();