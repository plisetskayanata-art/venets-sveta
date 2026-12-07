// ССЫЛКИ: замени # на настоящие адреса книги и соцсетей.
const SITE_LINKS = {
  authorToday: "#", // https://author.today/work/...
  litres: "#",      // https://www.litres.ru/...
  litnet: "#",      // https://litnet.com/...
  telegram: "#"     // https://t.me/...
};
const toast = document.getElementById("toast");
let toastTimer;
function notify(message){
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>toast.classList.remove("show"),2600);
}
function safeExternal(anchor,url,label){
  if(url && url !== "#"){
    anchor.href=url; anchor.target="_blank"; anchor.rel="noopener noreferrer";
  } else {
    anchor.href="#";
    anchor.addEventListener("click",e=>{e.preventDefault();notify(`Ссылка на ${label} скоро появится.`)});
  }
}
document.querySelectorAll("[data-link]").forEach(a=>safeExternal(a,SITE_LINKS[a.dataset.link],a.textContent.trim()));
document.querySelectorAll("[data-social]").forEach(a=>safeExternal(a,SITE_LINKS[a.dataset.social],"Telegram автора"));
document.querySelectorAll("[data-litres-review]").forEach(a=>safeExternal(a,SITE_LINKS.litres,"ЛитРес"));

const toggle=document.querySelector(".menu-toggle"), nav=document.querySelector(".main-nav");
toggle.addEventListener("click",()=>{
  const open=nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded",String(open));
  toggle.textContent=open?"×":"☰";
});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{
  nav.classList.remove("open");toggle.setAttribute("aria-expanded","false");toggle.textContent="☰";
}));
document.getElementById("year").textContent=new Date().getFullYear();

const STORAGE_KEY="naya-aster-venets-reviews-v1";
const form=document.getElementById("review-form"), list=document.getElementById("review-list"), count=document.getElementById("review-count");
function getReviews(){try{return JSON.parse(localStorage.getItem(STORAGE_KEY)||"[]").filter(x=>x&&typeof x.name==="string"&&typeof x.text==="string")}catch{return []}}
function renderReviews(){
  const reviews=getReviews(); count.textContent=`${reviews.length} ${reviews.length===1?"отзыв":reviews.length>1&&reviews.length<5?"отзыва":"отзывов"}`;
  list.replaceChildren();
  if(!reviews.length){const p=document.createElement("p");p.className="empty-reviews";p.textContent="Здесь появятся отзывы, оставленные в этом браузере.";list.append(p);return}
  reviews.slice().reverse().forEach(r=>{
    const article=document.createElement("article");article.className="review-item";
    const name=document.createElement("b");name.textContent=r.name;
    const time=document.createElement("time");time.textContent=r.date||"";
    const p=document.createElement("p");p.textContent=r.text;
    article.append(name,time,p);list.append(article);
  });
}
form.addEventListener("submit",e=>{
  e.preventDefault();
  const name=document.getElementById("review-name").value.trim();
  const text=document.getElementById("review-text").value.trim();
  if(name.length<2){notify("Имя должно содержать хотя бы 2 символа.");return}
  if(text.length<10){notify("Добавь немного больше текста — минимум 10 символов.");return}
  const reviews=getReviews();reviews.push({name,text,date:new Date().toLocaleDateString("ru-RU")});
  try{localStorage.setItem(STORAGE_KEY,JSON.stringify(reviews));form.reset();renderReviews();notify("Спасибо! Отзыв сохранён на этом устройстве.");}
  catch{notify("Не удалось сохранить отзыв в браузере.");}
});
renderReviews();
