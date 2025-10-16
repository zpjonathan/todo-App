const API = 'http://localhost:3000';

async function loadTasks(){
  try{
    const res = await fetch(API + '/tasks');
    const data = await res.json();
    const ul = document.getElementById('tasks');
    ul.innerHTML = '';
    data.forEach(t => {
      const li = document.createElement('li');
      li.className = 'task' + (t.completed ? ' completed' : '');
      li.innerHTML = `<span data-id="${t.id}" class="title">${t.title}</span>
        <div>
          <button class="del" data-id="${t.id}">Eliminar</button>
        </div>`;
      li.querySelector('.title').addEventListener('click', ()=> toggleTask(t.id, !t.completed));
      li.querySelector('.del').addEventListener('click', ()=> deleteTask(t.id));
      ul.appendChild(li);
    });
  }catch(e){console.error(e);alert('Error cargando tareas');}
}

async function addTask(title){
  try{
    const res = await fetch(API + '/tasks', {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({title})});
    if(res.status===201) loadTasks();
  }catch(e){console.error(e);}
}

async function toggleTask(id, completed){
  try{
    const res = await fetch(API + '/tasks/' + id, {method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify({completed})});
    if(res.status===200) loadTasks();
  }catch(e){console.error(e);}
}

async function deleteTask(id){
  try{
    const res = await fetch(API + '/tasks/' + id, {method:'DELETE'});
    if(res.status===204) loadTasks();
  }catch(e){console.error(e);}
}

document.getElementById('addBtn').addEventListener('click', ()=>{
  const v = document.getElementById('newTask').value.trim();
  if(!v) return;
  addTask(v);
  document.getElementById('newTask').value='';
});

window.onload = loadTasks;