/* Admin demo storage + rendering helpers
   Replace localStorage operations with API fetch calls when integrating backend.
*/

const STORAGE = {
  projectsKey: 'demo_projects_v1',
  clientsKey: 'demo_clients_v1',
  contactsKey: 'demo_contacts_v1',
  subsKey: 'demo_subs_v1'
};

// ---------- demo seed (only once) ----------
(function seedDemoData(){
  if(!localStorage.getItem(STORAGE.projectsKey)){
    const sampleProjects = [
      { id:'p_1', name:'Consultation', description:'Modern architecture consultation', img:'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2' },
      { id:'p_2', name:'Renovation Project', description:'Interior renovation for family home', img:'https://images.unsplash.com/photo-1570129477492-45c003edd2be' }
    ];
    localStorage.setItem(STORAGE.projectsKey, JSON.stringify(sampleProjects));
  }
  if(!localStorage.getItem(STORAGE.clientsKey)){
    const sampleClients = [
      { id:'c_1', name:'Rovahn Smith', role:'CEO', description:'Happy with service', img:'https://randomuser.me/api/portraits/men/41.jpg' },
      { id:'c_2', name:'Shivani Kayek', role:'Brand Designer', description:'Great attention to detail', img:'https://randomuser.me/api/portraits/women/65.jpg' }
    ];
    localStorage.setItem(STORAGE.clientsKey, JSON.stringify(sampleClients));
  }
  if(!localStorage.getItem(STORAGE.contactsKey)){
    const sampleContacts = [
      { id:'t_1', name:'Aman', email:'aman@mail.com', phone:'9999999999', city:'Indore' }
    ];
    localStorage.setItem(STORAGE.contactsKey, JSON.stringify(sampleContacts));
  }
  if(!localStorage.getItem(STORAGE.subsKey)){
    const sampleSubs = [
      { id:'s_1', email:'hello@demo.com' }
    ];
    localStorage.setItem(STORAGE.subsKey, JSON.stringify(sampleSubs));
  }
})();

// ---------- helpers ----------
function read(key){ return JSON.parse(localStorage.getItem(key) || '[]') }
function write(key, data){ localStorage.setItem(key, JSON.stringify(data)) }

// ---------- add functions (used by forms) ----------
function addProject(obj){
  const arr = read(STORAGE.projectsKey);
  arr.unshift(obj);
  write(STORAGE.projectsKey, arr);
}
function removeProject(id){
  const arr = read(STORAGE.projectsKey).filter(x=>x.id!==id);
  write(STORAGE.projectsKey, arr);
}
function addClient(obj){
  const arr = read(STORAGE.clientsKey);
  arr.unshift(obj);
  write(STORAGE.clientsKey, arr);
}
function removeClient(id){
  const arr = read(STORAGE.clientsKey).filter(x=>x.id!==id);
  write(STORAGE.clientsKey, arr);
}
function addContact(obj){
  const arr = read(STORAGE.contactsKey);
  arr.unshift(obj);
  write(STORAGE.contactsKey, arr);
}
function addSubscriber(obj){
  const arr = read(STORAGE.subsKey);
  // simple de-dupe by email
  if(arr.some(s=>s.email === obj.email)) return;
  arr.unshift(obj);
  write(STORAGE.subsKey, arr);
}
function removeSubscriber(id){
  const arr = read(STORAGE.subsKey).filter(x=>x.id!==id);
  write(STORAGE.subsKey, arr);
}

// ---------- render functions ----------
function renderStats(){
  document.getElementById('stat-projects') && (document.getElementById('stat-projects').innerText = read(STORAGE.projectsKey).length);
  document.getElementById('stat-clients') && (document.getElementById('stat-clients').innerText = read(STORAGE.clientsKey).length);
  document.getElementById('stat-contacts') && (document.getElementById('stat-contacts').innerText = read(STORAGE.contactsKey).length);
  document.getElementById('stat-subs') && (document.getElementById('stat-subs').innerText = read(STORAGE.subsKey).length);
}

function renderProjectsList() {
  const container = document.getElementById('projectsList');
  if(!container) return;
  const projects = read(STORAGE.projectsKey);
  if(!projects.length) { container.innerHTML = '<p>No projects yet.</p>'; return; }

  container.innerHTML = projects.map(p => {
    return `<div class="row">
      <img src="${escapeHtml(p.img||'')}">
      <div class="meta">
        <h4>${escapeHtml(p.name)}</h4>
        <p>${escapeHtml(p.description)}</p>
      </div>
      <div class="actions">
        <button class="btn" onclick="viewProject('${p.id}')">View</button>
        <button class="btn btn-danger" onclick="deleteProject('${p.id}')">Delete</button>
      </div>
    </div>`;
  }).join('');
}

function renderClientsList(){
  const container = document.getElementById('clientsList');
  if(!container) return;
  const clients = read(STORAGE.clientsKey);
  if(!clients.length){ container.innerHTML = '<p>No clients yet.</p>'; return; }

  container.innerHTML = clients.map(c => {
    return `<div class="row">
      <img src="${escapeHtml(c.img||'')}">
      <div class="meta">
        <h4>${escapeHtml(c.name)} <small style="color:var(--muted)"> — ${escapeHtml(c.role)}</small></h4>
        <p>${escapeHtml(c.description)}</p>
      </div>
      <div class="actions">
        <button class="btn" onclick="viewClient('${c.id}')">View</button>
        <button class="btn btn-danger" onclick="deleteClient('${c.id}')">Delete</button>
      </div>
    </div>`;
  }).join('');
}

function renderContactsTable(){
  const container = document.getElementById('contactsTable');
  if(!container) return;
  const rows = read(STORAGE.contactsKey);
  if(!rows.length) { container.innerHTML = '<p>No contact responses.</p>'; return; }

  container.innerHTML = rows.map(r => {
    return `<div class="row">
      <div class="meta">
        <h4>${escapeHtml(r.name)}</h4>
        <p>${escapeHtml(r.email)} • ${escapeHtml(r.phone)} • ${escapeHtml(r.city)}</p>
      </div>
      <div class="actions">
        <button class="btn btn-danger" onclick="deleteContact('${r.id}')">Delete</button>
      </div>
    </div>`;
  }).join('');
}

function renderSubscribersTable(){
  const container = document.getElementById('subsTable');
  if(!container) return;
  const subs = read(STORAGE.subsKey);
  if(!subs.length) { container.innerHTML = '<p>No subscribers.</p>'; return; }

  container.innerHTML = subs.map(s => {
    return `<div class="row">
      <div class="meta">
        <h4>${escapeHtml(s.email)}</h4>
        <p>ID: ${escapeHtml(s.id)}</p>
      </div>
      <div class="actions">
        <button class="btn btn-danger" onclick="deleteSubscriber('${s.id}')">Delete</button>
      </div>
    </div>`;
  }).join('');
}

// ---------- actions used in markup ----------
function viewProject(id){ const p = read(STORAGE.projectsKey).find(x=>x.id===id); if(p) alert(JSON.stringify(p,null,2)); }
function deleteProject(id){ if(!confirm('Delete project?')) return; removeProject(id); renderProjectsList(); renderStats(); }
function viewClient(id){ const c = read(STORAGE.clientsKey).find(x=>x.id===id); if(c) alert(JSON.stringify(c,null,2)); }
function deleteClient(id){ if(!confirm('Delete client?')) return; removeClient(id); renderClientsList(); renderStats(); }
function deleteContact(id){ if(!confirm('Delete contact?')) return; const arr = read(STORAGE.contactsKey).filter(x=>x.id!==id); write(STORAGE.contactsKey,arr); renderContactsTable(); renderStats(); }
function deleteSubscriber(id){ if(!confirm('Delete subscriber?')) return; removeSubscriber(id); renderSubscribersTable(); renderStats(); }

// ---------- small util ----------
function escapeHtml(str){ return String(str||'').replace(/[&<>"']/g, s => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[s]); }

// ---------- initial render for admin.html ----------
document.addEventListener('DOMContentLoaded', function(){
  renderStats(); renderProjectsList(); renderClientsList();

  // search
  const s = document.getElementById('searchInput');
  if(s) s.addEventListener('input', e => {
    const q = e.target.value.toLowerCase();
    const projects = read(STORAGE.projectsKey).filter(p => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
    const clients = read(STORAGE.clientsKey).filter(c => c.name.toLowerCase().includes(q) || c.description.toLowerCase().includes(q));
    // quick re-render (simple)
    const pContainer = document.getElementById('projectsList');
    pContainer && (pContainer.innerHTML = projects.map(p => `<div class="row"><img src="${escapeHtml(p.img)}"><div class="meta"><h4>${escapeHtml(p.name)}</h4><p>${escapeHtml(p.description)}</p></div><div class="actions"><button class="btn" onclick="viewProject('${p.id}')">View</button><button class="btn btn-danger" onclick="deleteProject('${p.id}')">Delete</button></div></div>`).join('') || '<p>No results.</p>');
    const cContainer = document.getElementById('clientsList');
    cContainer && (cContainer.innerHTML = clients.map(c => `<div class="row"><img src="${escapeHtml(c.img)}"><div class="meta"><h4>${escapeHtml(c.name)} <small style="color:var(--muted)"> — ${escapeHtml(c.role)}</small></h4><p>${escapeHtml(c.description)}</p></div><div class="actions"><button class="btn" onclick="viewClient('${c.id}')">View</button><button class="btn btn-danger" onclick="deleteClient('${c.id}')">Delete</button></div></div>`).join('') || '<p>No results.</p>');
  });

  const reset = document.getElementById('clearStorage');
  if(reset) reset.addEventListener('click', () => {
    if(!confirm('Reset demo data?')) return;
    localStorage.removeItem(STORAGE.projectsKey);
    localStorage.removeItem(STORAGE.clientsKey);
    localStorage.removeItem(STORAGE.contactsKey);
    localStorage.removeItem(STORAGE.subsKey);
    location.reload();
  });
});
