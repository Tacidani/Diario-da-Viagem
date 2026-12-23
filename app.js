(()=>{
 const TOTAL=46;let current=1,busy=false,pointer=null,suppressClick=false;
 const sheet=document.getElementById('sheet'),pageImage=document.getElementById('pageImage'),underImage=document.getElementById('underImage'),pageNow=document.getElementById('pageNow'),prevBtn=document.getElementById('prevBtn'),nextBtn=document.getElementById('nextBtn'),wrap=document.getElementById('bookWrap');
 const src=n=>`assets/page-${String(n).padStart(2,'0')}.webp`;
 function preload(n){if(n>=1&&n<=TOTAL){const im=new Image();im.src=src(n)}}
 function paint(){pageNow.textContent=current;prevBtn.disabled=current===1;nextBtn.disabled=current===TOTAL;pageImage.src=src(current);pageImage.alt=`Página ${current} de ${TOTAL} do Diário da Viagem`;underImage.src=src(Math.min(TOTAL,current+1));preload(current-1);preload(current+1)}
 function turn(dir){if(busy||(dir>0&&current===TOTAL)||(dir<0&&current===1))return;busy=true;const old=current,next=current+dir;underImage.src=src(next);sheet.classList.remove('turn-next','turn-prev','dragging');sheet.style.removeProperty('--angle');sheet.style.transform='';void sheet.offsetWidth;sheet.classList.add(dir>0?'turn-next':'turn-prev');setTimeout(()=>{current=next;sheet.classList.remove('turn-next','turn-prev');sheet.style.transform='';paint();busy=false},830)}
 nextBtn.addEventListener('click',()=>turn(1));prevBtn.addEventListener('click',()=>turn(-1));
 document.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='PageDown'){e.preventDefault();turn(1)}if(e.key==='ArrowLeft'||e.key==='PageUp'){e.preventDefault();turn(-1)}if(e.key==='Home'){if(!busy){current=1;paint()}}if(e.key==='End'){if(!busy){current=TOTAL;paint()}}});
 wrap.addEventListener('pointerdown',e=>{if(busy)return;const r=wrap.getBoundingClientRect(),x=e.clientX-r.left;if((x>r.width*.76&&current<TOTAL)||(x<r.width*.24&&current>1)){pointer={id:e.pointerId,startX:e.clientX,lastX:e.clientX,dir:x>r.width*.76?1:-1,width:r.width};wrap.setPointerCapture(e.pointerId);sheet.classList.add('dragging')}});
 wrap.addEventListener('pointermove',e=>{if(!pointer||e.pointerId!==pointer.id)return;pointer.lastX=e.clientX;const delta=(pointer.startX-e.clientX)/pointer.width;const progress=Math.max(0,Math.min(1,delta*pointer.dir));const angle=pointer.dir>0?-progress*165:progress*165;sheet.style.transform=`rotateY(${angle}deg)`});
 function endDrag(e){if(!pointer||e.pointerId!==pointer.id)return;const dx=e.clientX-pointer.startX,progress=Math.abs(dx)/pointer.width,dir=pointer.dir;pointer=null;sheet.classList.remove('dragging');sheet.style.transform='';if(progress>.22){suppressClick=true;turn(dir);setTimeout(()=>suppressClick=false,900)}}
 wrap.addEventListener('click',e=>{if(suppressClick){e.preventDefault();e.stopPropagation();return}const r=wrap.getBoundingClientRect(),x=e.clientX-r.left;if(x>r.width*.76)turn(1);else if(x<r.width*.24)turn(-1)});
 wrap.addEventListener('pointerup',endDrag);wrap.addEventListener('pointercancel',e=>{pointer=null;sheet.classList.remove('dragging');sheet.style.transform=''});
 paint();
})();
