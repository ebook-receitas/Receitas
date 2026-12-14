const grid=document.getElementById("recipeGrid"),searchInput=document.getElementById("searchInput"),filters=document.getElementById("categoryFilters"),totalCount=document.getElementById("totalCount"),showMoreButton=document.getElementById("showMore"),emptyState=document.getElementById("emptyState");
const PASSWORDS=["2026receitas","2027receitas","2028receitas"];
let activeCategory="Todas",visibleCount=12,currentRecipe=null,isUnlocked=false;
const categories=["Todas",...new Set(recipes.map(r=>r.category))];
const accessForm=document.getElementById("accessForm"),accessMessage=document.getElementById("accessMessage");
function renderFilters(){filters.innerHTML=categories.map(c=>`<button class="filter-btn ${c===activeCategory?"active":""}" type="button" data-category="${c}">${c}</button>`).join("");}
function getFilteredRecipes(){const term=searchInput.value.trim().toLocaleLowerCase("pt-BR");return recipes.filter(r=>(activeCategory==="Todas"||r.category===activeCategory)&&(r.title.toLocaleLowerCase("pt-BR").includes(term)||r.ingredients.join(" ").toLocaleLowerCase("pt-BR").includes(term)));}
function renderRecipes(){
 const list=getFilteredRecipes(),shown=list.slice(0,visibleCount);
 totalCount.textContent=isUnlocked?`${list.length} ${list.length===1?"receita":"receitas"}`:"100 receitas bloqueadas";
 emptyState.hidden=list.length!==0;
 showMoreButton.hidden=!isUnlocked||shown.length>=list.length;
 document.getElementById("lockedNotice").hidden=isUnlocked;
 document.getElementById("downloadAllWrap").hidden=!isUnlocked;
 searchInput.disabled=!isUnlocked;
 filters.querySelectorAll("button").forEach(b=>b.disabled=!isUnlocked);
 grid.innerHTML=shown.map(r=>isUnlocked
 ? `<article class="recipe-card"><img src="${r.image}" alt="${r.title}" loading="lazy" onerror="this.src='https://placehold.co/900x600/f0e8dc/405d49?text=Receita'"><div class="recipe-card-body"><small>${r.category}</small><h3>${r.title}</h3><div class="card-meta">◷ ${r.time} · ${r.servings}</div><button class="button button-dark" type="button" data-open-recipe="${r.id}">Ver receita</button></div></article>`
 : `<article class="recipe-card locked-card"><div class="locked-card-image"><span>🔒</span></div><div class="recipe-card-body"><small>CONTEÚDO BLOQUEADO</small><h3>Receita exclusiva</h3><div class="card-meta">Desbloqueie para ver os detalhes</div><button class="button button-dark" type="button" data-locked>Desbloquear acesso</button></div></article>`
 ).join("");
}
function openPayment(){const modal=document.getElementById("paymentModal");modal.classList.add("open");modal.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";}
function closePayment(){const modal=document.getElementById("paymentModal");modal.classList.remove("open");modal.setAttribute("aria-hidden","true");document.body.style.overflow="";}
document.getElementById("buyRecipesButton").addEventListener("click",openPayment);
function openRecipe(id){if(!isUnlocked){openPayment();return;}currentRecipe=recipes.find(r=>r.id===Number(id));if(!currentRecipe)return;document.getElementById("modalImage").src=currentRecipe.image;document.getElementById("modalImage").alt=currentRecipe.title;document.getElementById("modalCategory").textContent=currentRecipe.category;document.getElementById("modalTitle").textContent=currentRecipe.title;document.getElementById("modalMeta").textContent=`Tempo: ${currentRecipe.time} • Rendimento: ${currentRecipe.servings}`;document.getElementById("modalIngredients").innerHTML=currentRecipe.ingredients.map(x=>`<li>${x}</li>`).join("");document.getElementById("modalMethod").textContent=currentRecipe.method;const modal=document.getElementById("recipeModal");modal.classList.add("open");modal.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";}
function closeRecipe(){const modal=document.getElementById("recipeModal");modal.classList.remove("open");modal.setAttribute("aria-hidden","true");document.body.style.overflow="";}
function recipeText(r){return [r.title,`Categoria: ${r.category}`,`Tempo: ${r.time}`,`Rendimento: ${r.servings}`,"","INGREDIENTES",...r.ingredients.map(x=>"- "+x),"","MODO DE PREPARO",r.method,"","Sabores de Casa"].join("\n");}
function downloadText(filename,text){const blob=new Blob(["\ufeff"+text],{type:"text/plain;charset=utf-8"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download=filename;document.body.appendChild(a);a.click();a.remove();URL.revokeObjectURL(url);}
function downloadCurrentRecipe(){if(!isUnlocked||!currentRecipe)return;downloadText(currentRecipe.title.toLowerCase().replace(/[^a-z0-9]+/g,"-")+".txt",recipeText(currentRecipe));}
function downloadAllRecipes(){if(!isUnlocked){openPayment();return;}downloadText("100-receitas-sabores-de-casa.txt",recipes.map(recipeText).join("\n\n"+"=".repeat(55)+"\n\n"));}
function unlockWithPassword(p){if(PASSWORDS.includes(p)){isUnlocked=true;accessMessage.textContent="Acesso liberado! Agora você pode abrir e baixar as 100 receitas.";accessMessage.style.color="#315f3e";accessForm.reset();renderRecipes();document.getElementById("receitas").scrollIntoView({behavior:"smooth"});return true;}accessMessage.textContent="Senha incorreta. Confira a senha recebida e tente novamente.";accessMessage.style.color="#a33d35";return false;}
accessForm.addEventListener("submit",e=>{e.preventDefault();unlockWithPassword(document.getElementById("accessPassword").value.trim());});
filters.addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(!b||!isUnlocked)return;activeCategory=b.dataset.category;visibleCount=12;renderFilters();renderRecipes();});
searchInput.addEventListener("input",()=>{if(!isUnlocked)return;visibleCount=12;renderRecipes();});
grid.addEventListener("click",e=>{if(e.target.closest("[data-locked]")){openPayment();return;}const b=e.target.closest("[data-open-recipe]");if(b)openRecipe(b.dataset.openRecipe);});
showMoreButton.addEventListener("click",()=>{if(!isUnlocked)return;visibleCount+=12;renderRecipes();});
document.getElementById("closeModal").addEventListener("click",closeRecipe);document.getElementById("modalBackdrop").addEventListener("click",closeRecipe);document.getElementById("downloadRecipe").addEventListener("click",downloadCurrentRecipe);document.getElementById("downloadAll").addEventListener("click",downloadAllRecipes);
document.getElementById("closePayment").addEventListener("click",closePayment);document.getElementById("paymentBackdrop").addEventListener("click",closePayment);
document.getElementById("goToPassword").addEventListener("click",()=>{closePayment();document.getElementById("acesso").scrollIntoView({behavior:"smooth"});document.getElementById("accessPassword").focus();});
async function copyPix(keyElement,messageElement){try{await navigator.clipboard.writeText(keyElement.textContent.trim());messageElement.textContent="Chave Pix copiada!";}catch{messageElement.textContent="Não foi possível copiar automaticamente. Selecione e copie a chave acima.";}}
document.getElementById("copyPix").addEventListener("click",()=>copyPix(document.getElementById("pixKey"),document.getElementById("pixMessage")));
document.getElementById("copyModalPix").addEventListener("click",()=>copyPix(document.getElementById("modalPixKey"),document.getElementById("modalPixMessage")));
document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeRecipe();closePayment();}});
document.getElementById("menuToggle").addEventListener("click",()=>document.getElementById("mainNav").classList.toggle("open"));document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("mainNav").classList.remove("open")));
renderFilters();renderRecipes();
