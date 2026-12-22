const one = (selector, root=document) => root.querySelector(selector);
const menu = one('#menu');
const toggle = one('#toggle');
function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  menu.classList.toggle('open', open);
}
toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
document.addEventListener('click', event => {
  if (!toggle.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('open')) {
    setMenu(false);
    toggle.focus();
  }
});
function connectSlider(container, move){
  one('.prev',container).onclick=()=>move(-1);
  one('.next',container).onclick=()=>move(1);
  container.addEventListener('keydown',event=>{
    if(event.key==='ArrowRight') move(1);
    if(event.key==='ArrowLeft') move(-1);
  });
  let start;
  container.addEventListener('touchstart', event=>{start=event.touches[0]}, {passive:true});
  container.addEventListener('touchend', event=>{
    if(!start) return;
    const end=event.changedTouches[0];
    const dx=end.clientX-start.clientX;
    if(Math.abs(dx)>55 && Math.abs(dx)>Math.abs(end.clientY-start.clientY)*1.5) move(dx<0?1:-1);
    start=null;
  },{passive:true});
}
const projects = [
  {src:'saulriets.webp',alt:'Divas izgaismotas A veida mājas nogāzē saulrietā'},
  {src:'montaza.webp',alt:'A veida mājas montāža uz akmeņainas nogāzes'},
  {src:'koka-maja.webp',alt:'Māja ar vertikālu koka apdari un lieliem logiem'},
  {src:'privatmaja.jpg',alt:'Divstāvu māja ar tumšu koka fasādi'},
  {src:'maju-komplekss.webp',alt:'Koka mājiņu komplekss ar terasēm'},
  {src:'jumts.webp',alt:'Ēka ar izbūvētiem jumta logiem būvniecības laikā'},
  {src:'daudzdzivoklu-maja.webp',alt:'Daudzdzīvokļu māja ar balkoniem'}
];
const captions = ['A veida mājas','Māja ar koka fasādi','Mājiņu komplekss'];
const photos = [...document.querySelectorAll('.photos img')];
let slide=0;
function renderSlide(){
  photos.forEach((image, i)=>image.classList.toggle('show',i===slide));
  one('#caption').textContent=captions[slide];
  one('#current').textContent=String(slide+1).padStart(2,'0');
  one('#total').textContent=String(photos.length).padStart(2,'0');
  one('.track div').style.width=100/photos.length+'%';
  one('.track div').style.transform='translateX('+slide*100+'%)';
}
renderSlide();
connectSlider(one('.hero'),delta=>{
  slide=(slide+delta+photos.length)%photos.length;
  renderSlide();
});
if(projects.length){
  const gallery=one('.gallery');
  const dialog=one('#viewer');
  one('#projekti').hidden=false;
  one('.projectLink').hidden=false;
  let active=0;
  function show(index){
    active=(index+projects.length)%projects.length;
    const project=projects[active];
    one('img',dialog).src=project.src;
    one('img',dialog).alt=project.alt;
    one('span',dialog).textContent=project.alt;
    const message='Labdien! Mani interesē jūsu mājaslapā redzamais projekts “'+project.alt+'”. Vai varam pārrunāt līdzīgas mājas būvniecību?';
    const ios=/iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform==='MacIntel' && navigator.maxTouchPoints>1);
    one('.ask',dialog).href='sms:+37126641184'+(ios?'&':'?')+'body='+encodeURIComponent(message);
  }
  projects.forEach((item,index)=>{
    const button=document.createElement('button');
    const img=new Image();
    img.src=item.src;
    img.loading='lazy';
    img.alt=item.alt;
    button.append(img);
    button.setAttribute('aria-label','Apskatīt foto. '+item.alt);
    button.setAttribute('aria-haspopup','dialog');
    button.onclick=()=>{show(index);dialog.showModal()};
    gallery.append(button);
  });
  connectSlider(dialog,delta=>show(active+delta));
  one('.close',dialog).onclick=()=>dialog.close();
  dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close()});
}
