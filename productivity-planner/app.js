const seed=[
{id:1,title:'Complete project documentation',priority:'High',category:'Study',due:'2026-10-02',time:'18:00',done:false},
{id:2,title:'Review Java OOP concepts',priority:'Medium',category:'Study',due:'2026-10-02',time:'19:30',done:true},
{id:3,title:'Finish UI design assignment',priority:'High',category:'Work',due:'2026-10-03',time:'10:00',done:false},
{id:4,title:'30-minute focused study session',priority:'Low',category:'Personal',due:'2026-10-04',time:'08:00',done:false}
];
let tasks=JSON.parse(localStorage.getItem('focusflow_tasks')||'null')||seed; let filter='all';
const $=s=>document.querySelector(s); const $$=s=>document.querySelectorAll(s);
function save(){localStorage.setItem('focusflow_tasks',JSON.stringify(tasks));render()}
function fmt(d){return new Date(d+'T00:00:00').toLocaleDateString('en-IN',{day:'numeric',month:'short'})}
function render(){
 const today='2026-10-02', completed=tasks.filter(t=>t.done).length, overdue=tasks.filter(t=>!t.done&&t.due<today).length, todayTasks=tasks.filter(t=>t.due===today);
 $('#todayCount').textContent=todayTasks.length;$('#completedCount').textContent=completed;$('#overdueCount').textContent=overdue;$('#focusScore').textContent=(tasks.length?Math.round(completed/tasks.length*100):0)+'%';
 $('#totalAnalytics').textContent=tasks.length;$('#rateAnalytics').textContent=(tasks.length?Math.round(completed/tasks.length*100):0)+'%';$('#highDone').textContent=tasks.filter(t=>t.done&&t.priority==='High').length;
 const list=todayTasks.slice(0,6);$('#taskList').innerHTML=list.length?list.map(taskHTML).join(''):'<div class="empty">No tasks planned for today. Add one to get started.</div>';
 let shown=tasks.filter(t=>filter==='all'?true:filter==='today'?t.due===today:filter==='high'?t.priority==='High':t.done);$('#allTasks').innerHTML=shown.length?shown.map(taskHTML).join(''):'<div class="empty">No tasks match this filter.</div>';
 $('#upcoming').innerHTML=tasks.filter(t=>!t.done&&t.due>=today).sort((a,b)=>a.due.localeCompare(b.due)).slice(0,3).map(t=>`<div class="event"><b>${t.title}</b><span>${fmt(t.due)} · ${t.time}</span></div>`).join('')||'<div class="event">Nothing upcoming.</div>';
 const bars=[35,55,45,Math.max(20,completed*20),65,30,50];$('#chart').innerHTML=bars.map((h,i)=>`<div class="bar ${i===3?'today':''}" style="height:${h}%"></div>`).join('');
 $('#insightText').textContent=completed?`You have completed ${completed} of ${tasks.length} tasks. Keep your highest-priority work at the top of your day.`:'Start by adding your most important task. Your dashboard will track progress as you complete work.';
 renderCalendar();bindTaskButtons();
}
function taskHTML(t){return `<div class="task ${t.done?'done':''}"><button class="check" data-toggle="${t.id}">${t.done?'✓':''}</button><div><div class="title">${escapeHtml(t.title)}</div><small>${t.category} · ${fmt(t.due)} · ${t.time}</small></div><span class="priority ${t.priority}">${t.priority}</span><button class="ghost" data-delete="${t.id}">Delete</button></div>`}
function bindTaskButtons(){$$('[data-toggle]').forEach(b=>b.onclick=()=>{let t=tasks.find(x=>x.id==b.dataset.toggle);t.done=!t.done;save();toast(t.done?'Task completed ✓':'Task reopened')});$$('[data-delete]').forEach(b=>b.onclick=()=>{tasks=tasks.filter(x=>x.id!=b.dataset.delete);save();toast('Task deleted')})}
function renderCalendar(){let c=$('#calendar');let first=new Date(2026,9,1).getDay(),html='';for(let i=0;i<first;i++)html+='<div></div>';for(let d=1;d<=31;d++){let ds=`2026-10-${String(d).padStart(2,'0')}`, ts=tasks.filter(t=>t.due===ds);html+=`<div class="${d===2?'today':''}"><span class="daynum">${d}</span>${ts.slice(0,2).map(t=>`<span class="daytask">${escapeHtml(t.title)}</span>`).join('')}</div>`}c.innerHTML=html}
function openModal(){$('#modal').classList.add('show');$('#due').value='2026-10-02';$('#title').focus()}function closeModal(){$('#modal').classList.remove('show')}
$('#taskForm').onsubmit=e=>{e.preventDefault();tasks.push({id:Date.now(),title:$('#title').value,priority:$('#priority').value,category:$('#category').value,due:$('#due').value,time:$('#time').value,done:false});save();closeModal();e.target.reset();toast('Task created successfully ✓')};$('#addTop').onclick=openModal;$('#addTask2').onclick=openModal;$('#closeModal').onclick=closeModal;$('#focusBtn').onclick=()=>{toast('Focus mode started — 25 minutes');document.body.classList.add('focus-mode')};
$$('.nav,[data-view]').forEach(b=>b.onclick=()=>showView(b.dataset.view));function showView(v){$$('.view').forEach(x=>x.classList.remove('active-view'));$('#'+v).classList.add('active-view');$$('.nav').forEach(x=>x.classList.toggle('active',x.dataset.view===v));$('#pageTitle').textContent=v==='dashboard'?'Good evening, Navadeep 👋':v==='tasks'?'My Tasks':v==='schedule'?'Schedule':'Analytics'}
$$('.filter').forEach(b=>b.onclick=()=>{$$('.filter').forEach(x=>x.classList.remove('active'));b.classList.add('active');filter=b.dataset.filter;render()});
function toast(s){let x=$('#toast');x.textContent=s;x.classList.add('show');setTimeout(()=>x.classList.remove('show'),2200)}function escapeHtml(s){return s.replace(/[&<>'"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]))}render();
