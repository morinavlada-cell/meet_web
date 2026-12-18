import {address,options} from './lib.js'
const $=id=>document.getElementById(id)
const id=location.hash.slice(1)
$('host').value=localStorage.server||'localhost:8080'
function run(fn){return async e=>{
 e?.preventDefault()
 $('msg').textContent=''
 try{await fn()}catch(err){
 $('msg').textContent=err.message==='Failed to fetch'?'Сервер недоступен. Проверьте адрес и запуск сервера.':err.message
 $('msg').scrollIntoView()
 }
}}
async function api(path,method='GET',body){
 const base=address($('host').value)
 localStorage.server=base
 const r=await fetch(base+'/polls'+path,{method,headers:{'Content-Type':'application/json'},body:JSON.stringify(body)})
 const p=await r.json()
 if(!r.ok)throw Error(p.error)
 return p
}
function add(){
 if($('slots').children.length>=20)return
 const row=document.createElement('div')
 row.innerHTML='<input required type="datetime-local" min="2000-01-01T00:00" max="2099-12-31T23:59"><button type="button" aria-label="Удалить" class="light">×</button>'
 row.lastChild.onclick=()=>row.remove()
 $('slots').append(row)
}
add();add()
$('add').onclick=add
$('create').onsubmit=run(async()=>{
 const slots=options(Array.from(document.querySelectorAll('#slots input'),x=>x.value))
 const p=await api('','POST',{title:$('title').value,slots})
 location.hash=p.id
})
window.onhashchange=()=>location.reload()
const date=s=>s.slice(0,10).split('-').reverse().join('.')+' в '+s.slice(11)
function render(p){
 $('heading').textContent=p.title
 $('link').value=location.href
 $('best').textContent=p.best.length?'★ Больше всего голосов (МСК) — '+p.best.map(date).join(', '):'Пока никто не выбрал время · МСК'
 $('list').replaceChildren()
 p.slots.forEach((s,i)=>{
  const label=document.createElement('label')
  const box=document.createElement('input')
  box.type='checkbox';box.value=s
  label.append(box,' '+date(s)+' · '+p.counts[i]+' из '+p.votes.length)
  $('list').append(label)
 })
 $('people').textContent=p.votes.map(v=>v.name+' — '+(v.choices.map(date).join(', ')||'ничего не подходит')).join('\n')
 restore(p)
 $('name').oninput=()=>restore(p)
}
function restore(p){
 const vote=p.votes.find(v=>v.name.toLowerCase()===$('name').value.trim().toLowerCase())
 document.querySelectorAll('#list input').forEach(x=>x.checked=!!vote?.choices.includes(x.value))
}
const load=async()=>render(await api('/'+encodeURIComponent(id)))
$('config').onsubmit=run(async()=>{
 localStorage.server=address($('host').value)
 if(id)await load()
 $('msg').textContent='Адрес сохранён'
})
$('refresh').onclick=run(load)
$('copy').onclick=run(async()=>{
 $('link').select()
 await navigator.clipboard.writeText(location.href)
 $('msg').textContent='Ссылка скопирована'
})
$('vote').onsubmit=run(async()=>{
 const choices=Array.from(document.querySelectorAll(':checked'),x=>x.value)
 render(await api('/'+encodeURIComponent(id)+'/vote','PUT',{name:$('name').value,choices}))
 $('msg').textContent='Голос сохранён'
})
if(id){$('new').hidden=true;$('poll').hidden=false;run(load)()}
