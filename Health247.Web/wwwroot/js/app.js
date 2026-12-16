(()=>{
const $=s=>document.querySelector(s),esc=t=>t.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),sleep=ms=>new Promise(r=>setTimeout(r,ms));
const P={home:'M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10',chat:'M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z',file:'M6 3h9l4 4v14H6zM9 12h7M9 16h7M9 8h3',chart:'M4 20V10M10 20V4M16 20v-8M22 20H2',cal:'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',bell:'M6 16v-5a6 6 0 0 1 12 0v5l2 2H4zM10 21h4',search:'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-5-5',plus:'M12 5v14M5 12h14',user:'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0',set:'M4 7h9M17 7h3M4 17h3M11 17h9M15 4v6M9 14v6',out:'M10 4H5v16h5M15 8l4 4-4 4M19 12H9',send:'M22 2L11 13M22 2l-7 20-4-9-9-4z',clip:'M21 11l-9 9a5 5 0 0 1-7-7l9-9a3 3 0 0 1 4 4l-9 9a1 1 0 0 1-2-2l8-8',mic:'M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5 11a7 7 0 0 0 14 0M12 18v3',share:'M18 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM18 22a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM8.6 13.5l6.8 4M15.4 6.5l-6.8 4',dl:'M12 3v12M7 10l5 5 5-5M4 21h16',del:'M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14',heart:'M12 21s-8-5-8-11a4.5 4.5 0 0 1 8-3 4.5 4.5 0 0 1 8 3c0 6-8 11-8 11z',ref:'M20 11a8 8 0 1 0-2 6M20 4v7h-7',chev:'M6 9l6 6 6-6',lt:'M15 6l-6 6 6 6',info:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 11v6M12 8v.01',bmi:'M5 4h14v16H5zM9 9h6',drop:'M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z',flask:'M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3',bulb:'M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10c1 1 1 2 1 3h6c0-1 0-2 1-3a6 6 0 0 0-4-10z',spark:'M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z',chk:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM8 12l3 3 5-6',pen:'M4 20l4-1L19 8l-3-3L5 16z'};
const ic=n=>`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${P[n]}"/></svg>`;
document.querySelectorAll('i[data-i]').forEach(e=>e.outerHTML=ic(e.dataset.i));
const dd=n=>String(n).padStart(2,'0'),now=()=>new Date().toTimeString().slice(0,5),day=o=>{const d=new Date(Date.now()+(o||0)*864e5);return dd(d.getDate())+'/'+dd(d.getMonth()+1)+'/'+d.getFullYear()},short=()=>day().slice(0,5),fmt=n=>String(n).replace('.',',');
const bpSt=(s,d)=>typeof s!='number'?['Chưa có','n']:s>=140||d>=90?['Cao','r']:['Bình thường','g'],bmiSt=b=>!b?['Chưa có','n']:b<18.5?['Thiếu cân','y']:b<25?['Bình thường','g']:b<30?['Thừa cân','y']:['Béo phì','r'];
const toast=t=>{const e=$('#toast');e.textContent=t;e.className='show';clearTimeout(toast.t);toast.t=setTimeout(()=>e.className='',2000)};
const AUTH=document.body.dataset.auth=='1';
const RT=document.body.dataset.rtypes||'Xét nghiệm,Chẩn đoán,Đơn thuốc,Khác',UAV=document.body.dataset.avatar?'<img src="'+esc(document.body.dataset.avatar)+'" alt="">':'🧑';
function save(){if(!AUTH)return;clearTimeout(save.t);save.t=setTimeout(()=>fetch('/api/state',{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify({C:C,S:S,nid:nid,X:X,xid:xid})}).catch(()=>{}),600)}
const fit=()=>{const a=$('#app'),z=innerWidth<500?1:Math.min(1,innerWidth/1280);a.style.cssText=z<1?`width:1280px;height:${innerHeight/z}px;transform:scale(${z});transform-origin:0 0`:''};
addEventListener('resize',fit);fit();
/* ===== Dữ liệu demo giả lập ===== */
const S={h:1.7,rec:[],tx:[],rm:[],me:{},set:{th:'',ai:'Ngắn gọn'},lab:[{d:'21/01',k:'Đường huyết',v:5.4,u:'mmol/L'},{d:'21/01',k:'Cholesterol',v:5.8,u:'mmol/L'}],
bp:[['15/01',138,86,78],['16/01',134,88,80],['17/01',133,87,76],['18/01',137,89,82],['19/01',134,88,79],['20/01',137,90,84],['21/01',145,92,86]],
bmi:[['15/01',68.6],['16/01',68.4],['17/01',68.3],['18/01',68.2],['19/01',68.1],['20/01',68],['21/01',67.9]],
adv:[['Theo dõi chỉ số','Theo dõi huyết áp tại nhà 2 lần/ngày (sáng và tối) trong 7 ngày.'],['Dinh dưỡng','Giảm muối (< 5g/ngày), hạn chế đồ chiên rán, tăng rau xanh và trái cây.'],['Vận động','Duy trì vận động tối thiểu 30 phút/ngày (đi bộ, đạp xe, yoga).'],['Tái khám','Kiểm tra lại mỡ máu sau 1 – 3 tháng theo dõi lối sống.']].map(a=>({c:a[0],t:a[1],s:0,cr:'21/01/2026',du:'28/01/2026'}))};
const bytes=n=>n>1048576?(n/1048576).toFixed(1)+' MB':Math.max(1,Math.round(n/1024))+' KB';
const chip=(n,s,t,r)=>`<div class="file"><span class="th">${t}</span><div><b>${esc(n)}</b><small>${s} • ${t}</small></div>${r||ic('dl')}</div>`;
const rw=(i,n,v,u,s)=>`<tr><td>${ic(i)}${n}</td><td><b>${v}</b> ${u}</td><td><span class="bd ${s[1]}">${s[0]}</span></td></tr>`;
const REP=[`<h4>${ic('chk')} Đã phân tích hồ sơ bệnh án của bạn</h4><p>Dựa trên kết quả bạn cung cấp, tôi đã trích xuất và phân tích các thông tin chính:</p><table class="tb">${rw('heart','Huyết áp','145 / 92','mmHg',['Cao','r'])}${rw('bmi','BMI','23,5','',['Bình thường','g'])}${rw('drop','Đường huyết (Glucose)','5,4','mmol/L',['Bình thường','g'])}${rw('flask','Cholesterol toàn phần','5,8','mmol/L',['Hơi cao','y'])}</table>`,
`<div class="mint"><h4>${ic('spark')} Nhận định tổng quát</h4><ul><li>Huyết áp đang ở mức cao (≥ 140/90 mmHg).</li><li>BMI trong ngưỡng bình thường (18,5 – 24,9).</li><li>Một số chỉ số mỡ máu (Cholesterol) hơi cao, cần theo dõi và điều chỉnh lối sống.</li></ul><p>Tôi đã tự động tạo các gợi ý hành động và cập nhật vào bảng theo dõi bên phải (“Lời khuyên”). Bạn có thể xem và đánh dấu hoàn thành tại đó.</p></div>`,
`<p class="nt">Kết quả chỉ mang tính tham khảo (dữ liệu demo giả lập). Health247 AI không thay thế bác sĩ, không kê đơn hay yêu cầu đổi thuốc.</p>`];
let C=[{id:1,t:'Phân tích kết quả xét nghiệm',tm:'10:26',pin:0,m:[{r:'u',h:'Đây là kết quả khám sức khỏe của tôi hôm nay, hãy phân tích và cho tôi biết tình trạng hiện tại.'+chip('Ket_qua_xet_nghiem.pdf','2.4 MB','PDF'),t:'10:24',x:'',f:1},{r:'a',h:REP.join(''),t:'10:26'}]},
...['Tư vấn kiểm soát huyết áp|Hôm qua','Đánh giá chỉ số sức khỏe|20/01','Chế độ ăn giảm cholesterol|19/01','Hỏi về đơn thuốc|18/01'].map((x,i)=>({id:i+2,t:x.split('|')[0],tm:x.split('|')[1],pin:0,m:[{r:'a',h:'<p>Đây là cuộc trò chuyện mẫu (dữ liệu giả lập).</p>',t:'09:00'}]}))];
let cur=1,nid=9,all=false,pend=null,X={},xid=0,tb=0,R=7,mid=0,ch={};
const conv=()=>C.find(c=>c.id==cur);
/* ===== Lịch sử trò chuyện ===== */
function hist(){const q=$('#q').value.toLowerCase(),l=C.filter(c=>!q||(c.t+' '+c.m.map(m=>m.h).join(' ').replace(/<[^>]*>/g,' ')).toLowerCase().includes(q)),pins=l.filter(c=>c.pin),rec=l.filter(c=>!c.pin),shown=all||q?rec:rec.slice(0,4);
const it=c=>`<div class="hi ${c.id==cur?'on':''}" data-id="${c.id}">${ic('chat')}<span class="n">${esc(c.t)}</span><small>${c.tm}</small><button class="mn" data-mn="${c.id}">⋯</button></div>`;
$('#hist').innerHTML=(pins.length?'<div class="gl">Đã ghim</div>'+pins.map(it).join(''):'')+(rec.length?'<div class="gl">Gần đây</div>'+shown.map(it).join(''):'')+(rec.length>4&&!q?`<div class="more" id="more">${all?'Thu gọn':'Xem tất cả ('+rec.length+')'}</div>`:'')+(l.length?'':'<div class="gl">Không tìm thấy</div>');save()}
const title=()=>$('#ctl').textContent=conv().t;
function pick(id){cur=id;hist();title();go('chat');$('#app').classList.remove('pv')}
function del(id){C=C.filter(c=>c.id!=id);if(!C.length)newChat();if(cur==id)cur=C[0].id;hist();draw();title()}
function newChat(){C.unshift({id:nid,t:'Cuộc trò chuyện mới',tm:now(),pin:0,auto:1,m:[{r:'a',h:'<p>Xin chào! Bạn có thể gửi chỉ số (ví dụ: “huyết áp 145/92, nhịp tim 86 lần/phút”) hoặc tải kết quả xét nghiệm để mình phân tích.</p>',t:now()}]});cur=nid++}
$('#hist').onclick=e=>{const m=e.target.closest('[data-mn]');if(m){e.stopPropagation();mid=+m.dataset.mn;const r=m.getBoundingClientRect(),c=C.find(x=>x.id==mid),u=$('#mnu');u.innerHTML=`<button data-a="pin">${c.pin?'Bỏ ghim':'Ghim'}</button><button data-a="ren">Đổi tên</button><button data-a="del">Xóa</button>`;u.style.cssText=`display:block;left:${r.left}px;top:${r.bottom+4}px`;return}
if(e.target.id=='more'){all=!all;return hist()}const h=e.target.closest('.hi');if(h&&!e.target.isContentEditable)pick(+h.dataset.id)};
$('#mnu').onclick=e=>{const a=e.target.dataset.a,c=C.find(x=>x.id==mid);if(!a)return;if(a=='pin'){c.pin=c.pin?0:1;hist()}if(a=='del')del(mid);
if(a=='ren'){const n=$(`.hi[data-id="${mid}"] .n`);n.contentEditable=true;n.focus();getSelection().selectAllChildren(n);n.onblur=()=>{c.t=n.textContent.trim()||c.t;hist();title()};n.onkeydown=k=>{if(k.key=='Enter'){k.preventDefault();n.blur()}}}};
document.addEventListener('click',()=>$('#mnu').style.display='none');
$('#nbtn').onclick=()=>{newChat();hist();title();go('chat')};
$('#sbtn').onclick=()=>{const q=$('#q');q.hidden=!q.hidden;q.value='';hist();if(!q.hidden)q.focus()};$('#q').oninput=hist;
$('#col').onclick=()=>$('#app').classList.toggle('c');
$('#ctl').onblur=()=>{const c=conv();c.t=$('#ctl').textContent.trim()||c.t;hist()};$('#ctl').onkeydown=e=>{if(e.key=='Enter'){e.preventDefault();e.target.blur()}};
$('#del').onclick=()=>del(cur);
$('#shr').onclick=()=>(navigator.clipboard?navigator.clipboard.writeText(location.href):Promise.reject()).then(()=>toast('Đã sao chép liên kết'),()=>toast('Không thể sao chép liên kết'));
$('#dl').onclick=()=>{const c=conv(),t=c.m.map(m=>`[${m.t}] ${m.r=='u'?'Bạn':'AI'}: ${m.h.replace(/<[^>]*>/g,' ')}`).join('\n\n'),a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'text/plain'}));a.download=c.t+'.txt';a.click()};
$('#tp').onclick=()=>$('#app').classList.add('pv');$('#tc').onclick=()=>$('#app').classList.remove('pv');
/* ===== Chat ===== */
const msg=m=>m.r=='u'?`<div class="row u"><div class="bub u"><div class="body">${m.h}</div><time>${m.t}</time></div><span class="av">${UAV}</span></div>`:`<div class="row"><span class="av">🤖</span><div class="bub"><div class="body">${m.h}</div><div class="acts"><button data-a="cp">Sao chép</button><button data-a="rg">Tạo lại</button><button data-a="up">👍</button><button data-a="dn">👎</button><time>${m.t}</time></div></div></div>`;
const end=f=>{const b=$('#msgs');if(f||b.scrollHeight-b.scrollTop-b.clientHeight<400)b.scrollTop=b.scrollHeight};
function draw(){$('#msgs').innerHTML=conv().m.map(msg).join('');end(1)}
async function say(parts){const c=conv(),box=$('#msgs');box.insertAdjacentHTML('beforeend','<div class="row" id="ty"><span class="av">🤖</span><div class="bub dots">Đang phân tích…</div></div>');end();parts=await parts;await sleep(200);const ty=$('#ty');if(ty)ty.remove();
const m={r:'a',h:'',t:now()};c.m.push(m);let b=document.createElement('div');if(cur==c.id){box.insertAdjacentHTML('beforeend',msg(m));b=box.lastElementChild.querySelector('.body')}
for(const p of parts){m.h+=p;b.insertAdjacentHTML('beforeend',p);end();await sleep(450)}c.tm=m.t;hist()}
function ext(x){const id=++xid;X[id]=x;const li=x.k=='lab'?`<li>${esc(x.n)}: <b>${fmt(x.v)} ${esc(x.u)}</b></li><li>Ngày: <b>${day()}</b></li>`:x.k=='bp'?`<li>Huyết áp tâm thu: <b>${x.s}</b> mmHg</li><li>Huyết áp tâm trương: <b>${x.dia}</b> mmHg</li><li>Nhịp tim: <b>${x.hr?x.hr+' lần/phút':'chưa rõ'}</b></li><li>Ngày đo: <b>${day()}</b></li>`:`<li>Cân nặng: <b>${fmt(x.w)} kg</b></li><li>Chiều cao: <b>${fmt(x.h)} m</b></li><li>BMI: <b>${fmt(x.b)}</b> (${bmiSt(x.b)[0]})</li>`;
return `<div class="ext" data-x="${id}"><b>Dữ liệu AI trích xuất – chờ bạn xác nhận</b><ul>${li}</ul><button class="ok" data-ok="${id}">Xác nhận và lưu</button><button data-no="${id}">Bỏ qua</button></div>`}
const done=(id,h)=>{const re=new RegExp(`<div class="ext" data-x="${id}">[\\s\\S]*?</div>`);C.forEach(c=>c.m.forEach(m=>m.h=m.h.replace(re,`<div class="ext"><b>${h}</b></div>`)));const e=$(`.ext[data-x="${id}"]`);if(e)e.outerHTML=`<div class="ext"><b>${h}</b></div>`};
async function local(t,f,say){
if(f||/phân tích/i.test(t))return say(REP);
const bp=t.match(/(\d{2,3})\s*\/\s*(\d{2,3})/),hr=t.match(/(\d{2,3})\s*(?:lần|nhịp|bpm)/i),w=t.match(/(\d{2,3}(?:[.,]\d)?)\s*kg/i);let h=null,a=t.match(/\b(\d)\s*m\s*(\d{2})\b/i);if(a)h=+(a[1]+'.'+a[2]);else if((a=t.match(/(\d{3})\s*cm/i)))h=a[1]/100;
const out=[];
if(bp)out.push('<p>Mình nhận thấy đây là dữ liệu huyết áp. Vui lòng kiểm tra lại trước khi lưu:</p>',ext({k:'bp',s:+bp[1],dia:+bp[2],hr:hr?+hr[1]:0}));
if(w){const hh=h||S.h,ww=+w[1].replace(',','.');out.push(`<p>Mình đã tính BMI từ số liệu bạn cung cấp${h?'':' (dùng chiều cao đã lưu)'}:</p>`,ext({k:'bmi',w:ww,h:hh,b:+(ww/(hh*hh)).toFixed(1)}))}
if(out.length){out.push('<p class="nt">Dữ liệu chỉ được lưu vào bảng theo dõi sau khi bạn xác nhận.</p>');return say(out)}
if(/thuốc/i.test(t))return say(['<p>Mình không thể kê đơn hoặc hướng dẫn tự ý thay đổi thuốc. Hãy hỏi bác sĩ hoặc dược sĩ; bạn có thể gửi đơn thuốc để mình giúp tóm tắt thông tin.</p>',REP[2]]);
const k=/chế độ ăn|ăn uống|dinh dưỡng|muối|mỡ/i.test(t)?['Dinh dưỡng','Ưu tiên rau xanh, cá, ngũ cốc nguyên hạt; giảm muối và đồ chiên rán.']:/vận động|tập|thể dục|đi bộ/i.test(t)?['Vận động','Đi bộ nhanh 30 phút/ngày, 5 ngày/tuần, tăng dần cường độ.']:null;
if(k){S.adv.push({c:k[0],t:k[1],s:0,cr:day(),du:day(7)});tab();return say([`<h4>${ic('spark')} Gợi ý ${k[0].toLowerCase()}</h4><p>${k[1]}</p>`,'<p>Mình đã thêm gợi ý này vào tab “Lời khuyên” để bạn theo dõi tiến độ.</p>',REP[2]])}
return say(['<p>Mình chưa thấy dữ liệu sức khỏe trong tin nhắn. Bạn có thể gửi: “huyết áp 145/92, nhịp tim 86 lần/phút”, “nặng 68 kg, cao 1m70”, hoặc tải kết quả xét nghiệm (PDF/ảnh).</p>'])}
async function send(t){t=(t==null?$('#txt').value:t).trim();const f=pend;if(!t&&!f)return;$('#txt').value='';pend=null;$('#fp').innerHTML='';const c=conv();if(c.auto){c.t=(t||f.n).slice(0,34);c.auto=0;title()}
const m={r:'u',h:esc(t)+(f?chip(f.n,f.s,f.t):''),t:now(),x:t,f:!!f,fl:f&&f.fl};c.m.push(m);c.tm=m.t;$('#msgs').insertAdjacentHTML('beforeend',msg(m));end(1);hist();await reply(t,!!f,f&&f.fl)}
$('#send').onclick=()=>send();$('#txt').onkeydown=e=>{if(e.key=='Enter'&&!e.isComposing)send()};
document.querySelectorAll('#chips button').forEach(b=>b.onclick=()=>send(b.textContent.trim()));
$('#msgs').onclick=async e=>{const b=e.target.closest('button');if(!b)return;const a=b.dataset.a;
if(a=='cp'){try{await navigator.clipboard.writeText(b.closest('.bub').querySelector('.body').innerText);toast('Đã sao chép')}catch(x){toast('Không thể sao chép')}}
if(a=='up'||a=='dn'){b.parentNode.querySelectorAll('button').forEach(x=>x.classList.remove('on'));b.classList.add('on');toast('Cảm ơn bạn đã đánh giá')}
if(a=='rg'){const u=conv().m.filter(m=>m.r=='u').pop();if(u)reply(u.x||'',u.f,u.fl)}
if(b.dataset.ok){const x=X[b.dataset.ok];if(!x)return toast('Dữ liệu chờ xác nhận đã hết hạn, hãy gửi lại');if(x.k=='bp')S.bp.push([short(),x.s,x.dia,x.hr||'–']);else if(x.k=='lab')S.lab.push({d:short(),k:x.n,v:x.v,u:x.u});else{S.h=x.h;S.bmi.push([short(),x.w])}done(b.dataset.ok,'✓ Đã xác nhận và lưu vào bảng theo dõi');tab()}
if(b.dataset.no)done(b.dataset.no,'Đã bỏ qua dữ liệu này.')};
$('#clip').onclick=()=>$('#file').click();
$('#file').onchange=e=>{const f=e.target.files[0];e.target.value='';if(!f)return;const pdf=f.type=='application/pdf';if(!pdf&&!f.type.startsWith('image/'))return toast('Chỉ hỗ trợ hình ảnh hoặc PDF');if(f.size>10485760)return toast('File vượt quá 10 MB');pend={n:f.name,s:bytes(f.size),t:pdf?'PDF':'IMG',fl:f};$('#fp').innerHTML=chip(pend.n,pend.s,pend.t,'<button class="ib" id="rm">✕</button>')};
$('#fp').onclick=e=>{if(e.target.id=='rm'){pend=null;$('#fp').innerHTML=''}};
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;$('#mic').onclick=()=>{if(!SR)return toast('Trình duyệt chưa hỗ trợ nhận diện giọng nói');const r=new SR();r.lang='vi-VN';r.onresult=e=>{$('#txt').value+=e.results[0][0].transcript};r.start()};
/* ===== Bảng phân tích bên phải ===== */
function line(id,lb,sets,min,max){const el=$('#'+id);if(!window.Chart||!el)return;if(ch[id])ch[id].destroy();ch[id]=new Chart(el,{type:'line',data:{labels:lb,datasets:sets.map(s=>({label:s[0],data:s[1],borderColor:s[2],backgroundColor:s[2]+'1f',pointBackgroundColor:s[2],tension:.3,fill:true,pointRadius:3,borderWidth:2}))},options:{maintainAspectRatio:false,scales:{y:{min:min,max:max}},plugins:{legend:{position:'right',labels:{usePointStyle:true,boxWidth:8}}}}})}
const mrow=(i,n,v,u,s)=>`<div class="mr">${ic(i)}<span>${n}</span><span><b>${v}</b> <small>${u}</small></span><span class="bd ${s[1]}">${s[0]}</span></div>`;
const sel=()=>`<select class="sel" id="rng">${[7,30,90].map(n=>`<option value="${n}" ${n==R?'selected':''}>${n} ngày</option>`).join('')}</select>`;
const bmiNow=()=>S.bmi.length?+(S.bmi[S.bmi.length-1][1]/(S.h*S.h)).toFixed(1):0,lastBp=()=>S.bp[S.bp.length-1]||['–','–','–','–'];
const ST=['Chưa thực hiện','Đang thực hiện','Hoàn thành'];
const V=[()=>{const l=lastBp(),b=bmiNow();return `<div class="card ov"><div><b>Chỉ số tổng quan</b><div class="ring" title="Điểm minh họa (demo)"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" fill="none" stroke="var(--b)" stroke-width="9"/><circle cx="60" cy="60" r="52" fill="none" stroke="var(--g)" stroke-width="9" stroke-linecap="round" stroke-dasharray="248 327" transform="rotate(-90 60 60)"/></svg><div class="rt"><span><b>76</b>/100</span><em>Khá</em></div></div></div><div>${mrow('heart','Huyết áp',l[1]+' / '+l[2],'mmHg',bpSt(l[1],l[2]))}${mrow('bmi','BMI',fmt(b),'',bmiSt(b))}${chol()}</div></div>
<div class="card"><div class="sh"><b>Diễn biến huyết áp</b>${sel()}</div><div class="cv"><canvas id="c1"></canvas></div></div>
<div class="mintc"><div class="sh"><b>${ic('spark')} Gợi ý hành động từ AI</b><small class="nt">Cập nhật: ${now()}, ${day()}</small></div>${S.adv.slice(0,4).map((a,i)=>`<div class="ad ${a.s==2?'done':''}"><span class="nb">${i+1}</span><span style="flex:1">${a.t}</span><input type="checkbox" data-c="${i}" ${a.s==2?'checked':''}></div>`).join('')}</div>`},
()=>{const b=bmiNow(),s=bmiSt(b),w=(S.bmi[S.bmi.length-1]||[0,0])[1];return `<div class="st"><div class="card"><small>Cân nặng</small><b>${fmt(w)}</b>kg</div><div class="card"><small>Chiều cao</small><b>${fmt(S.h)}</b>m</div><div class="card"><small>BMI</small><b>${fmt(b)}</b><span class="bd ${s[1]}">${s[0]}</span></div></div>
<div class="card"><div class="sh"><b>BMI theo thời gian</b>${sel()}</div><div class="cv"><canvas id="c2"></canvas></div></div>
<div class="card"><b>Lịch sử thay đổi cân nặng</b><table class="tb">${S.bmi.slice().reverse().map(r=>`<tr><td>${r[0]}</td><td><b>${fmt(r[1])}</b> kg</td><td>BMI ${fmt((r[1]/(S.h*S.h)).toFixed(1))}</td></tr>`).join('')}</table></div>`},
()=>{const l=lastBp();return `<div class="st"><div class="card"><small>Tâm thu</small><b>${l[1]}</b>mmHg</div><div class="card"><small>Tâm trương</small><b>${l[2]}</b>mmHg</div><div class="card"><small>Nhịp tim</small><b>${l[3]}</b>lần/phút</div></div>
<div class="card"><div class="sh"><b>Diễn biến huyết áp</b>${sel()}</div><div class="cv"><canvas id="c3"></canvas></div></div>
<div class="card"><b>Lịch sử các lần đo</b><table class="tb">${S.bp.slice().reverse().map(r=>{const t=bpSt(r[1],r[2]);return `<tr><td>${r[0]}</td><td><b>${r[1]}/${r[2]}</b> mmHg</td><td>${r[3]} lần/phút</td><td><span class="bd ${t[1]}">${t[0]}</span></td></tr>`}).join('')}</table></div>`},
()=>['Dinh dưỡng','Vận động','Theo dõi chỉ số','Tái khám'].map(c=>{const l=S.adv.map((a,i)=>[a,i]).filter(x=>x[0].c==c);return l.length?`<div class="card"><div class="sh"><b>${c}</b></div>${l.map(x=>{const a=x[0],i=x[1];return `<div class="ad ${a.s==2?'done':''}"><input type="checkbox" data-c="${i}" ${a.s==2?'checked':''}><span style="flex:1">${a.t}<br><small class="nt">Tạo: ${a.cr} · Cần làm trước: ${a.du}</small></span><button class="bd ${['n','y','g'][a.s]}" data-s="${i}">${ST[a.s]}</button></div>`}).join('')}</div>`:''}).join('')];
function tab(i){save();if(i!=null)tb=i;document.querySelectorAll('.tabs button').forEach((b,j)=>b.classList.toggle('on',j==tb));$('#pb').innerHTML=V[tb]()+'<small class="nt">Dữ liệu demo giả lập – chỉ có giá trị minh họa.</small>';
if(tb!=1&&tb!=3){const d=S.bp.slice(-R),s=[['Huyết áp tâm thu',d.map(r=>r[1]),'#e5322d'],['Huyết áp tâm trương',d.map(r=>r[2]),'#2f6fe4']];if(tb==2)s.push(['Nhịp tim',d.map(r=>+r[3]||null),'#16a05a']);line(tb?'c3':'c1',d.map(r=>r[0]),s,50,170)}
if(tb==1){const d=S.bmi.slice(-R);line('c2',d.map(r=>r[0]),[['BMI',d.map(r=>+(r[1]/(S.h*S.h)).toFixed(1)),'#16a05a']],15,35)}}
document.querySelectorAll('.tabs button').forEach((b,i)=>b.onclick=()=>tab(i));
$('#rf').onclick=()=>{tab();toast('Đã làm mới dữ liệu')};
$('#pb').onchange=e=>{const t=e.target;if(t.id=='rng'){R=+t.value;tab()}else if(t.dataset.c!=null){S.adv[t.dataset.c].s=t.checked?2:0;tab()}};
$('#pb').onclick=e=>{const b=e.target.closest('[data-s]');if(b){const a=S.adv[b.dataset.s];a.s=(a.s+1)%3;tab()}};
/* ===== AI thật, trang menu, form hồ sơ ===== */
const SYS='Bạn là Health247 AI, trợ lý sức khỏe cá nhân. Trả lời MỌI câu hỏi của người dùng bằng tiếng Việt, rõ ràng, dùng Markdown (tiêu đề ##, bảng, danh sách) khi phù hợp. Tuân theo kieuTraLoi trong dữ liệu (Ngắn gọn hoặc Chi tiết). Luôn đối chiếu với DỮ LIỆU NGƯỜI DÙNG (hồ sơ cá nhân, hồ sơ bệnh án, chỉ số, lịch sử điều trị, nhắc lịch, lời khuyên) khi liên quan. Không chẩn đoán chắc chắn, không kê đơn, không yêu cầu đổi hay ngừng thuốc; chỉ dùng khoảng tham chiếu có trong tài liệu hoặc nguồn rõ ràng; với dấu hiệu nghiêm trọng hãy khuyên đi khám. Nếu đọc được chỉ số mới từ tài liệu hoặc tin nhắn, thêm ở CUỐI câu trả lời đúng một dòng <data>JSON</data> dạng {"m":[{"k":"bp","s":145,"d":92,"hr":86},{"k":"wt","w":68,"h":1.7},{"k":"lab","n":"Cholesterol","v":5.8,"u":"mmol/L"}],"a":[{"c":"Dinh dưỡng","t":"..."}]} (c là Dinh dưỡng, Vận động, Theo dõi chỉ số hoặc Tái khám). Không có thì bỏ dòng này.';
const today=()=>new Date().toISOString().slice(0,10),NT='<p class="nt">Thông tin chỉ mang tính tham khảo, không thay thế bác sĩ.</p>';
const ctx=()=>JSON.stringify({kieuTraLoi:S.set.ai||'Ngắn gọn',hoSoCaNhan:(({cccd,phone,email,addr,...r})=>r)(S.me),hoSoBenhAn:S.rec,chiSo:{huyetAp:S.bp.map(r=>({ngay:r[0],tamThu:r[1],tamTruong:r[2],nhipTim:r[3]})),canNang:S.bmi.map(r=>({ngay:r[0],kg:r[1]})),chieuCaoM:S.h,xetNghiem:S.lab},lichSuDieuTri:S.tx,nhacLich:S.rm,loiKhuyen:S.adv.map(a=>({loai:a.c,noiDung:a.t,trangThai:ST[a.s]}))});
const chol=()=>{const x=S.lab.filter(l=>l.k=='Cholesterol').pop();return x?mrow('flask','Cholesterol',fmt(x.v),x.u,x.v>=5.2?['Hơi cao','y']:['Bình thường','g']):''};
const md=s=>{let o='',ul=0,tb=0;const inl=t=>esc(t).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>');
for(const r of s.split('\n')){const l=r.trim();
if(/^\|.*\|$/.test(l)){if(/^\|[\s:|-]+\|$/.test(l))continue;const c=l.slice(1,-1).split('|').map(x=>inl(x.trim())),h=tb?'td':'th';if(!tb){o+='<table class="tb">';tb=1}o+='<tr>'+c.map(x=>`<${h}>${x}</${h}>`).join('')+'</tr>';continue}
if(tb){o+='</table>';tb=0}
if(/^([-*]|\d+\.) /.test(l)){if(!ul){o+='<ul>';ul=1}o+='<li>'+inl(l.replace(/^([-*]|\d+\.) /,''))+'</li>';continue}
if(ul){o+='</ul>';ul=0}
if(/^#{1,4} /.test(l))o+='<h4>'+inl(l.replace(/^#+ /,''))+'</h4>';else if(l)o+='<p>'+inl(l)+'</p>'}
return o+(tb?'</table>':'')+(ul?'</ul>':'')};
async function pdfText(f){const L=window.pdfjsLib;if(!L)throw new Error('pdf');L.GlobalWorkerOptions.workerSrc='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';const d=await L.getDocument({data:await f.arrayBuffer()}).promise;let t='';for(let i=1;i<=Math.min(d.numPages,15);i++){const p=await(await d.getPage(i)).getTextContent();t+=p.items.map(x=>x.str).join(' ')+'\n'}return t}
async function ask(t,fl){if(fl&&!(fl instanceof Blob))fl=null;const c=conv(),q=t||'Hãy đọc và phân tích tài liệu đính kèm.',
his=c.m.slice(-9,-1).map(m=>({role:m.r=='u'?'user':'assistant',content:((m.x!=null?m.x:m.h.replace(/<[^>]*>/g,' '))||'.').slice(0,1500)}));
if(AUTH){const fd=new FormData();fd.append('message',q);fd.append('context',ctx());fd.append('history',JSON.stringify(his));if(fl)fd.append('file',fl);const r=await fetch('/api/chat',{method:'POST',body:fd});if(!r.ok)throw new Error('ai');return (await r.json()).text}
const sm=await claude.use('sample');if(!sm)throw new Error('ai');let u=q,im=[];
if(fl){if(fl.type=='application/pdf')u+='\n\n[Nội dung PDF "'+fl.name+'"]\n'+(await pdfText(fl)).slice(0,20000);else if((await sm.limits()).images)im=[fl]}
const r=await sm([{role:'user',content:SYS+'\n\nDỮ LIỆU NGƯỜI DÙNG (JSON):\n'+ctx()},{role:'assistant',content:'Đã nhận dữ liệu.'}].concat(his,[{role:'user',content:u}]),{images:im,cache:false});return r.text}
function parse(r){const mm=r.match(/<data>([\s\S]*?)<\/data>/);let d={};try{d=JSON.parse(mm[1])}catch(x){}
const parts=r.replace(/<data>[\s\S]*?(<\/data>|$)/,'').trim().split(/\n\s*\n/).filter(Boolean).map(md),m=d.m||[],a=d.a||[],cats=['Dinh dưỡng','Vận động','Theo dõi chỉ số','Tái khám'];
m.forEach(x=>{if(x.k=='bp')parts.push(ext({k:'bp',s:+x.s,dia:+x.d,hr:+x.hr||0}));else if(x.k=='wt'){const h=+x.h||S.h;parts.push(ext({k:'bmi',w:+x.w,h:h,b:+(x.w/(h*h)).toFixed(1)}))}else if(x.k=='lab')parts.push(ext({k:'lab',n:String(x.n),v:+x.v,u:String(x.u||'')}))});
a.forEach(x=>S.adv.push({c:cats.includes(x.c)?x.c:'Theo dõi chỉ số',t:String(x.t),s:0,cr:day(),du:day(7)}));
if(a.length){tab();parts.push('<p>Mình đã thêm '+a.length+' gợi ý vào tab “Lời khuyên”.</p>')}
if(m.length)parts.push('<p class="nt">Chỉ số AI đọc được chỉ lưu vào bảng theo dõi sau khi bạn xác nhận.</p>');
parts.push(NT);return parts}
function reply(t,f,fl){return say(ask(t,fl).then(parse).catch(()=>{toast('Chưa kết nối được AI, dùng chế độ cục bộ');return local(t,f,x=>x)}))}
const F={rec:{t:'Hồ sơ bệnh án',file:1,f:[['title','Tiêu đề','text'],['date','Ngày khám','date'],['hosp','Cơ sở y tế','text'],['type','Loại hồ sơ','select',RT],['note','Ghi chú','area']],ln:r=>`<b>${esc(r.title)}</b> · ${esc(r.type||'')} · ${r.date||''}<br><small class="nt">${esc(r.hosp||'')}${r.note?' · '+esc(r.note):''}${r.fn?' · 📎 '+esc(r.fn)+(r.txt?' (AI đã đọc nội dung)':''):''}</small>`},
tx:{t:'Lịch sử điều trị',f:[['date','Ngày','date'],['title','Chẩn đoán / đợt điều trị','text'],['doc','Bác sĩ / cơ sở điều trị','text'],['note','Thuốc, phác đồ, kết quả','area']],ln:r=>`<b>${esc(r.title)}</b> · ${r.date||''}<br><small class="nt">${esc(r.doc||'')}${r.note?' · '+esc(r.note):''}</small>`},
rm:{t:'Nhắc lịch',chk:1,f:[['date','Ngày','date'],['time','Giờ','time'],['title','Nội dung nhắc (tái khám, uống thuốc, đo huyết áp...)','text']],ln:r=>`<b>${esc(r.title)}</b><br><small class="nt">${r.date||''} ${r.time||''}</small>`}};
const fm=(k,f,v,file)=>`<form class="fm" data-k="${k}">${f.map(x=>`<label>${x[1]}${x[2]=='area'?`<textarea name="${x[0]}">${esc(v[x[0]]||'')}</textarea>`:x[2]=='select'?`<select name="${x[0]}">${x[3].split(',').map(o=>`<option ${v[x[0]]==o?'selected':''}>${o}</option>`).join('')}</select>`:`<input name="${x[0]}" type="${x[2]}" value="${esc(v[x[0]]||(x[2]=='date'&&k!='me'?today():''))}" ${x[0]=='title'?'required':''}>`}</label>`).join('')}${file?'<label>Đính kèm hồ sơ (PDF hoặc ảnh, tối đa 10 MB)<input type="file" name="file" accept="image/*,.pdf"></label>':''}<button class="go">Lưu</button></form>`;
const sec=k=>{const c=F[k],L=S[k];return `<h3>${c.t}</h3>${fm(k,c.f,{},c.file)}<div>${L.length?L.slice().reverse().map(r=>`<div class="li ${r.done?'done':''}">${c.chk?`<input type="checkbox" data-d="${k}:${r.id}" ${r.done?'checked':''}>`:''}<span style="flex:1">${c.ln(r)}</span><button data-x="${k}:${r.id}" title="Xóa">${ic('del')}</button></div>`).join(''):'<p class="nt">Chưa có mục nào. Hãy thêm mục đầu tiên bằng form phía trên.</p>'}</div>`};
const metList=()=>{const L=[].concat(S.bp.map(r=>[r[0],'Huyết áp',r[1]+'/'+r[2]+' mmHg'+(r[3]!='–'?', '+r[3]+' lần/phút':'')]),S.bmi.map(r=>[r[0],'Cân nặng',fmt(r[1])+' kg']),S.lab.map(r=>[r.d,esc(r.k),fmt(r.v)+' '+esc(r.u)]));return `<table class="tb"><tr><th>Ngày</th><th>Chỉ số</th><th>Giá trị</th></tr>${L.reverse().slice(0,40).map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</table>`};
const PG={home:()=>{const l=lastBp();return `<h3>Trang chủ</h3><p class="nt">AI đọc toàn bộ dữ liệu bên dưới để trả lời câu hỏi của bạn.</p><div class="st">${[['rec','Hồ sơ bệnh án'],['tx','Điều trị'],['rm','Nhắc lịch']].map(x=>`<div class="card" data-go="${x[0]}" style="cursor:pointer"><b>${S[x[0]].length}</b>${x[1]}</div>`).join('')}</div><div class="card" style="margin:12px 0">Huyết áp gần nhất: <b>${l[1]}/${l[2]} mmHg</b> · BMI <b>${fmt(bmiNow())}</b></div><button class="go" data-go="chat">Trò chuyện với AI</button>`},
met:()=>`<h3>Chỉ số sức khỏe</h3><form class="fm" data-k="met"><label>Loại chỉ số<select name="k"><option value="bp">Huyết áp</option><option value="wt">Cân nặng (kg)</option><option value="ht">Chiều cao (cm)</option><option>Đường huyết</option><option>Cholesterol</option></select></label><label>Giá trị (tâm thu / kg / cm / mmol/L)<input name="v" type="number" step="any" required></label><label>Tâm trương (chỉ huyết áp)<input name="v2" type="number"></label><label>Nhịp tim (chỉ huyết áp)<input name="hr" type="number"></label><button class="go">Lưu chỉ số</button></form>${metList()}`,
me:()=>`<h3>Cá nhân hóa</h3><p class="nt">Thông tin này giúp AI trả lời đúng với bạn.</p>${fm('me',[['name','Tên hiển thị','text'],['dob','Ngày sinh','date'],['sex','Giới tính','select','Nam,Nữ,Khác'],['hist','Tiền sử bệnh, dị ứng','area'],['meds','Thuốc đang dùng','area']],S.me,0)}`};
/* =====================================================================
   HỒ SƠ BỆNH ÁN – GIAO DIỆN MỚI
   Dán nguyên khối này vào wwwroot/js/app.js, ngay PHÍA TRÊN dòng:  let CV='chat';
   (dùng lại S, sec(), bmiNow(), lastBp(), save(), toast()... có sẵn nên phải đặt sau chúng)
   ===================================================================== */
Object.assign(P,{phone:'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z',mail:'M3 6h18v12H3zM3 7l9 7 9-7',pin:'M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11zM12 8a2 2 0 1 0 0 4 2 2 0 0 0 0-4z',id:'M3 5h18v14H3zM7 10h4M7 14h4M14 9h4M14 13h4',ruler:'M3 17L17 3l4 4L7 21zM8 12l2 2M11 9l2 2M14 6l2 2',img:'M4 5h16v14H4zM4 15l5-5 4 4 3-3 4 4M9 9v.01',save:'M5 3h12l4 4v14H5zM8 3v6h8V3M8 21v-7h8v7',eye:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z'});
let PT=0; // tab đang mở: 0..4
const PFT=[['user','Thông tin cá nhân'],['heart','Tiền sử bệnh'],['chart','Thông tin sức khỏe'],['file','Hồ sơ điều trị'],['clip','Tài liệu đính kèm']],
BLOOD=['A+','A-','B+','B-','AB+','AB-','O+','O-'];
const age=d=>{const b=new Date(d),n=new Date();if(!d||isNaN(b))return '–';let a=n.getFullYear()-b.getFullYear();if(n<new Date(n.getFullYear(),b.getMonth(),b.getDate()))a--;return a<0?'–':a};
const lab=k=>{const x=S.lab.filter(l=>l.k==k).pop();return x?fmt(x.v)+' <small>'+esc(x.u||'')+'</small>':'–'};
// 1 ô nhập có icon: (icon, nhãn, name, giá trị, cột, thuộc tính html thêm)
const pfi=(i,lb,nm,v,c,x)=>`<label class="pfl ${c}">${lb}${x&&x.includes('required')?'<em class="rq">*</em>':''}<span class="pfi">${ic(i)}<input name="${nm}" value="${esc(String(v==null?'':v))}" ${x||''}></span></label>`;

function PF(){
 const m=S.me||{},bd=document.body.dataset,av=bd.avatar,h=+(S.h*100).toFixed(1)||'',w=S.bmi.length?S.bmi[S.bmi.length-1][1]:'',
  b=bmiNow(),bs=bmiSt(b),l=lastBp(),bp=bpSt(l[1],l[2]);
 const avb=AUTH?`<label class="pfb pri">${ic('img')}Chọn ảnh<small>JPG, PNG, WebP · tối đa 2 MB</small><input type="file" id="pfile" accept="image/jpeg,image/png,image/webp" hidden></label>${av?`<button type="button" class="pfb" id="pfdel">${ic('del')}Xóa ảnh</button>`:''}`:'<p class="nt">Đăng nhập để đổi ảnh đại diện.</p>';
 return `<div class="hs" data-p="${PT}">
<div class="hh2"><span class="ib2">${ic('file')}</span><div><h2>Hồ sơ bệnh án</h2><p>Quản lý thông tin cá nhân, tiền sử bệnh và hồ sơ khám chữa bệnh</p></div></div>
<div class="pft">${PFT.map((t,i)=>`<button type="button" data-pt="${i}" class="${i==PT?'on':''}">${ic(t[0])}${t[1]}</button>`).join('')}</div>

<form class="pff" data-k="pf">
<div class="tp tp0 pfc"><h3>${ic('user')} Thông tin cá nhân</h3><div class="pfg">
 <div>
  <b class="pfh">${ic('img')} Ảnh đại diện (4:6)</b>
  <div class="pfav"><div class="pfp">${av?`<img src="${esc(av)}" alt="Ảnh đại diện">`:ic('user')}</div><div class="pfab">${avb}</div></div>
  <p class="nt pfcap">${ic('chk')} Ảnh hiển thị theo tỉ lệ 4:6 (Rộng : Cao = 2 : 3)</p>
  <div class="pfq"><b class="pfh">${ic('heart')} Thông tin nhanh</b>
   <div class="r"><span>${ic('cal')} Tuổi</span><b id="qa">${m.dob?age(m.dob)+' tuổi':'–'}</b></div>
   <div class="r"><span>${ic('bmi')} BMI</span><b id="qb">${b?fmt(b):'–'}</b></div>
   <div class="r"><span>${ic('drop')} Nhóm máu</span><b id="qc">${esc(m.blood||'–')}</b></div></div>
 </div>
 <div class="pfr3">
  ${pfi('user','Họ và tên','name',m.name||bd.name,'c6','required')}
  ${pfi('cal','Ngày sinh','dob',m.dob,'c3','required type="date"')}
  <div class="pfl c3">Giới tính<em class="rq">*</em><div class="pfrd">${['Nam','Nữ','Khác'].map(x=>`<label><input type="radio" name="sex" value="${x}" ${m.sex==x?'checked':''} required> ${x}</label>`).join('')}</div></div>
  ${pfi('id','Số CCCD/CMND','cccd',m.cccd,'c6','inputmode="numeric" pattern="\\d{9}|\\d{12}" title="9 hoặc 12 chữ số"')}
  ${pfi('phone','Số điện thoại','phone',m.phone,'c6','required type="tel" inputmode="tel" pattern="[0-9+ ]{9,15}" title="Số điện thoại không hợp lệ"')}
  ${pfi('mail','Email','email',m.email,'c6','type="email"')}
  ${pfi('pin','Địa chỉ thường trú','addr',m.addr,'c6')}
  ${pfi('ruler','Chiều cao (cm)','cm',h,'c4','type="number" min="50" max="250" step="0.1"')}
  ${pfi('bmi','Cân nặng (kg)','kg',w,'c4','type="number" min="10" max="300" step="0.1"')}
  <label class="pfl c4">Nhóm máu<span class="pfi">${ic('drop')}<select name="blood"><option value="">Chọn</option>${BLOOD.map(x=>`<option ${m.blood==x?'selected':''}>${x}</option>`).join('')}</select></span></label>
  ${pfi('flask','Bệnh lý nền (nếu có)','chronic',m.chronic,'c12','placeholder="Không có"')}
  <label class="pfl c12">Ghi chú khác<span class="pfi ta">${ic('pen')}<textarea name="note" placeholder="Nhập ghi chú bổ sung...">${esc(m.note||'')}</textarea></span></label>
 </div></div></div>

<div class="tp tp1 pfc"><h3>${ic('heart')} Tiền sử bệnh</h3><div class="pfr3">
 <label class="pfl c12">Tiền sử bệnh, dị ứng<span class="pfi ta">${ic('heart')}<textarea name="hist" rows="5">${esc(m.hist||'')}</textarea></span></label>
 <label class="pfl c12">Thuốc đang dùng<span class="pfi ta">${ic('flask')}<textarea name="meds" rows="4">${esc(m.meds||'')}</textarea></span></label>
</div></div>

<div class="tp tp2 pfc"><h3>${ic('chart')} Thông tin sức khỏe</h3><div class="st pfs">
 <div class="card"><small>Cân nặng</small><b>${w?fmt(w):'–'}</b>kg</div>
 <div class="card"><small>Chiều cao</small><b>${h?fmt(h):'–'}</b>cm</div>
 <div class="card"><small>BMI</small><b>${b?fmt(b):'–'}</b><span class="bd ${bs[1]}">${bs[0]}</span></div>
 <div class="card"><small>Huyết áp gần nhất</small><b>${l[1]}/${l[2]}</b>mmHg <span class="bd ${bp[1]}">${bp[0]}</span></div>
 <div class="card"><small>Đường huyết</small><b>${lab('Đường huyết')}</b></div>
 <div class="card"><small>Cholesterol</small><b>${lab('Cholesterol')}</b></div></div>
 <p class="nt" style="margin:10px 0">Cân nặng, chiều cao sửa ở tab Thông tin cá nhân. Huyết áp, đường huyết, cholesterol nhập ở mục Chỉ số sức khỏe.</p>
 <button type="button" class="go" data-go="met">Nhập chỉ số mới</button></div>

<div class="pfbar"><button type="button" class="pfb" id="pfrs">${ic('ref')} Làm mới</button><span class="sp"></span><button class="go">${ic('save')} Lưu thông tin</button><button type="button" class="pfb" id="pfpv">${ic('eye')} Xem trước</button></div>
</form>

<div class="tp tp3 tpx">${sec('tx')}</div>
<div class="tp tp4 tpx">${sec('rec')}</div>
<dialog id="pfdlg" class="pfd"></dialog>
</div>`}

/* --- Lưu ảnh đại diện: dùng lại /Account/UpdateProfile và /Account/RemoveAvatar có sẵn --- */
async function avPost(url,fd){const t=$('[name=__RequestVerificationToken]');if(!AUTH||!t)return toast('Cần đăng nhập để đổi ảnh');
 fd.append('__RequestVerificationToken',t.value);fd.append('name',document.body.dataset.name||'');
 try{const r=await fetch(url,{method:'POST',body:fd});if(!r.ok)throw 0;toast('Đã cập nhật ảnh đại diện');setTimeout(()=>location.reload(),700)}catch(x){toast('Không cập nhật được ảnh')}}
function pfPreview(){const d=Object.fromEntries(new FormData($('.pff'))),dl=$('#pfdlg'),
 R=[['Họ và tên',d.name],['Ngày sinh',(d.dob||'').split('-').reverse().join('/')],['Giới tính',d.sex],['CCCD/CMND',d.cccd],['Số điện thoại',d.phone],['Email',d.email],['Địa chỉ thường trú',d.addr],['Chiều cao',d.cm&&d.cm+' cm'],['Cân nặng',d.kg&&d.kg+' kg'],['Nhóm máu',d.blood],['Bệnh lý nền',d.chronic],['Tiền sử bệnh, dị ứng',d.hist],['Thuốc đang dùng',d.meds],['Ghi chú khác',d.note]];
 dl.innerHTML=`<h3>Xem trước hồ sơ</h3><table class="tb">${R.map(r=>`<tr><td>${r[0]}</td><td>${esc(String(r[1]||'–'))}</td></tr>`).join('')}</table><button type="button" class="go">Đóng</button>`;dl.showModal()}
const pfq=()=>{const f=$('.pff');if(!f)return;const d=Object.fromEntries(new FormData(f)),h=(+d.cm||0)/100,w=+d.kg||0,b=h&&w?+(w/(h*h)).toFixed(1):0;
 $('#qa').textContent=d.dob?age(d.dob)+' tuổi':'–';$('#qb').textContent=b?fmt(b):'–';$('#qc').textContent=d.blood||'–'};
$('#pg').addEventListener('input',pfq);
$('#pg').addEventListener('click',e=>{const t=e.target.closest('[data-pt]');
 if(t){PT=+t.dataset.pt;$('.hs').dataset.p=PT;document.querySelectorAll('[data-pt]').forEach(x=>x.classList.toggle('on',x.dataset.pt==PT));return}
 if(e.target.closest('#pfrs'))go('rec');                                  // Làm mới: nạp lại dữ liệu đã lưu
 else if(e.target.closest('#pfdel'))avPost('/Account/RemoveAvatar',new FormData());
 else if(e.target.closest('#pfpv'))pfPreview();
 else if(e.target.closest('#pfdlg button'))$('#pfdlg').close()});
$('#pg').addEventListener('change',e=>{if(e.target.id!='pfile')return;const f=e.target.files[0];e.target.value='';if(!f)return;
 if(!/^image\/(jpeg|png|webp)$/.test(f.type))return toast('Chỉ hỗ trợ ảnh JPG, PNG hoặc WebP');if(f.size>2e6)return toast('Ảnh tối đa 2 MB');
 const fd=new FormData();fd.append('avatar',f);avPost('/Account/UpdateProfile',fd)});

let CV='chat';
function go(v){CV=v;document.querySelectorAll('.side nav a,.bot a').forEach(a=>a.classList.toggle('on',a.dataset.v==(v=='me'?'set':v)));$('.chat').classList.toggle('pgv',v!='chat');$('#app').classList.toggle('wide',v=='rec');if(v=='chat')return draw();$('#pg').innerHTML=v=='rec'?PF():F[v]?sec(v):PG[v]();$('#app').classList.remove('pv')}
document.querySelectorAll('.side nav a,.bot a').forEach(a=>{if(a.dataset.v)a.onclick=()=>go(a.dataset.v)});
if(AUTH){const d=document.body.dataset;$('.bot').insertAdjacentHTML('afterbegin','<a href="/Account/Profile" class="usr"><span class="av">'+UAV+'</span><span class="tx">'+esc(d.name||'')+'</span></a>'+(d.admin=='1'?'<a href="/Admin">'+ic('chart')+'<span class="tx">Trang quản trị</span></a>':''))}
$('#pg').onsubmit=async e=>{e.preventDefault();const f=e.target,k=f.dataset.k,d=Object.fromEntries(new FormData(f));
if(k=='met'){const v=+d.v;if(d.k=='bp')S.bp.push([short(),v,+d.v2||0,+d.hr||'–']);else if(d.k=='wt')S.bmi.push([short(),v]);else if(d.k=='ht')S.h=v>3?v/100:v;else S.lab.push({d:short(),k:d.k,v:v,u:'mmol/L'});tab()}
else if(k=='me')S.me=Object.assign(S.me||{},d);
else if(k=='pf'){const cm=+d.cm,kg=+d.kg;delete d.cm;delete d.kg;S.me=Object.assign(S.me||{},d);if(cm>0)S.h=+(cm/100).toFixed(3);const last=S.bmi.length?+S.bmi[S.bmi.length-1][1]:0;if(kg>0&&kg!=last)S.bmi.push([short(),kg]);tab()}
else{const fl=d.file;delete d.file;const r=Object.assign({id:Date.now()},d);if(fl&&fl.size){if(fl.size>10485760||!(fl.type=='application/pdf'||fl.type.startsWith('image/')))return toast('Chỉ nhận PDF hoặc ảnh, tối đa 10 MB');r.fn=fl.name;if(fl.type=='application/pdf'){try{r.txt=(await pdfText(fl)).slice(0,6000)}catch(x){}}}S[k].push(r)}
save();toast('Đã lưu');go(CV)};
$('#pg').onclick=e=>{const b=e.target.closest('[data-x]'),c=e.target.dataset.d,n=e.target.closest('[data-go]');
if(b){const p=b.dataset.x.split(':');S[p[0]]=S[p[0]].filter(r=>r.id!=p[1]);save();go(CV)}
else if(c){const p=c.split(':');S[p[0]].find(r=>r.id==p[1]).done=e.target.checked;save();go(CV)}
else if(n)go(n.dataset.go)};
const th=()=>{const t=S.set&&S.set.th;if(t)document.documentElement.dataset.theme=t;else document.documentElement.removeAttribute('data-theme')};
const SM=()=>{const lo=`${ic('out')}<span><b>Đăng xuất</b></span>${ic('chev')}`;return `<div class="sm"><div class="li" data-go="me">${ic('user')}<span><b>Cá nhân hóa</b><br><small class="nt">Thông tin giúp AI trả lời đúng với bạn</small></span>${ic('chev')}</div>${AUTH?`<a class="li" href="/Account/Profile">${ic('set')}<span><b>Tài khoản</b><br><small class="nt">Ảnh đại diện, tên hiển thị, đổi mật khẩu</small></span>${ic('chev')}</a>`:''}${AUTH?`<a class="li out2" href="/Account/Logout">${lo}</a>`:`<div class="li out2" id="lo">${lo}</div>`}</div>`};
PG.set=()=>{const o=(id,l,c)=>`<label>${l}<select id="${id}">${c.map(x=>`<option value="${x[0]}" ${(S.set[id]||(id=='ai'?'Ngắn gọn':''))==x[0]?'selected':''}>${x[1]}</option>`).join('')}</select></label>`;return `<h3>Cài đặt</h3><div class="fm">${o('th','Giao diện',[['','Theo thiết bị'],['light','Sáng'],['dark','Tối']])}${o('ai','Kiểu trả lời của AI',[['Ngắn gọn','Ngắn gọn'],['Chi tiết','Chi tiết']])}</div>${SM()}<hr><p><button class="go" id="rst" style="background:#e5322d">Xóa toàn bộ dữ liệu của tôi</button></p><p class="nt">Xóa chat, hồ sơ, chỉ số, điều trị và nhắc lịch của tài khoản này.</p>`};
$('#pg').onchange=e=>{const t=e.target;if(t.id=='th'){S.set.th=t.value;th();save()}if(t.id=='ai'){S.set.ai=t.value;save()}};
$('#pg').addEventListener('click',e=>{const b=e.target;if(b.id!='rst')return;if(!b.dataset.s){b.dataset.s=1;b.textContent='Bấm lần nữa để xác nhận xóa';return}(AUTH?fetch('/api/state',{method:'DELETE'}):Promise.resolve()).then(()=>location.reload())});
$('#pg').addEventListener('click',e=>{if(e.target.closest('#lo'))toast('Bản demo: chưa có đăng nhập thật')});
(async()=>{if(AUTH){try{const r=await fetch('/api/state'),d=r.ok?await r.json():null;if(d&&d.C&&d.C.length){C=d.C;Object.assign(S,d.S);nid=d.nid||nid;X=d.X||{};xid=d.xid||0;cur=C[0].id}else if(r.ok){S.bp=[];S.bmi=[];S.lab=[];S.adv=[];C=[];newChat();cur=C[0].id}}catch(e){}}th();hist();title();draw();tab(0)})();
})();
