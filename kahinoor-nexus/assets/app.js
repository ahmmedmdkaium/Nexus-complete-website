(() => {
  const $ = (s, root=document) => root.querySelector(s);
  const $$ = (s, root=document) => [...root.querySelectorAll(s)];
  const page = document.body.dataset.page || "home";
  const routes = [
    ["Home","index.html"],["About","about.html"],["Projects","projects.html"],["AI Lab","ai-lab.html"],
    ["Automation Lab","automation-lab.html"],["Digital Workspace","workspace.html"],["Technology","technology.html"],["My Journey","journey.html"],["Contact","contact.html"]
  ];
  const projects = [
    {id:"pixelharbor",name:"PixelHarbor Studio",category:"web",glyph:"▱",status:"Concept / evolving",desc:"A digital studio concept helping small businesses establish a polished online presence through clear service pathways and instant quote experiences.",tech:["HTML","CSS","JavaScript"],long:"PixelHarbor Studio explores how a focused web experience can make digital services approachable for restaurants, clinics, schools, and community organizations. The concept emphasizes clarity, trust, responsive design, and a practical quote journey."},
    {id:"nexus-core",name:"Nexus Core",category:"concept",glyph:"✳",status:"Interactive concept",desc:"A cinematic personal digital universe with a living 3D identity core, spatial navigation, and a constellation of experiments.",tech:["Three.js","JavaScript","CSS"],long:"Nexus Core is the experience architecture behind KAHINOOR // NEXUS. It brings together a visual identity system, interactive navigation, a responsive content structure, and a real-time 3D environment."},
    {id:"ai-companion",name:"AI Companion",category:"ai",glyph:"◉",status:"Prototype concept",desc:"A conversational interface concept designed to make complex learning topics easier to explore.",tech:["AI concepts","JavaScript","UX"],long:"AI Companion is a front-end exploration of how an assistant can guide learning through structured prompts, contextual suggestions, and clear feedback. This archive page is a concept record, not a live AI service."},
    {id:"flowforge",name:"FlowForge Automations",category:"systems",glyph:"⌘",status:"Prototype concept",desc:"A visual workflow concept that connects triggers, decisions, and actions into understandable automation sequences.",tech:["JavaScript","Workflow design","UX"],long:"FlowForge explores a visual language for personal automation. Its goal is to make system logic understandable by showing how events move through conditions and actions."},
    {id:"studygrid",name:"StudyGrid",category:"web",glyph:"▦",status:"Learning project concept",desc:"A browser-based study organizer concept for tracking subjects, tasks, and learning sessions.",tech:["HTML","CSS","JavaScript","LocalStorage"],long:"StudyGrid is a proposed study management environment with lightweight task tracking, subject organization, and browser persistence. It is designed as a practical learning project."},
    {id:"signal-atlas",name:"Signal Atlas",category:"ai",glyph:"⌖",status:"Research concept",desc:"A searchable map of ideas, prompts, and experiments for exploring emerging technology.",tech:["AI workflows","Information design","JavaScript"],long:"Signal Atlas imagines a research archive where useful prompts, observations, and experiment outcomes can be tagged, searched, and revisited over time."}
  ];
  // Navigation and responsive menu
  const active = page === "project-detail" ? "projects" : page;
  $$("[data-nav]").forEach(a => { if(a.dataset.nav===active) a.classList.add("active"); });
  const toggle = $(".mobile-toggle"), nav = $(".nav");
  toggle?.addEventListener("click",()=>{nav.classList.toggle("open");toggle.textContent=nav.classList.contains("open")?"✕":"☰";});
  $$("a",nav||document).forEach(a=>a.addEventListener("click",()=>nav?.classList.remove("open")));
  $$("[data-year]").forEach(el=>el.textContent=new Date().getFullYear());

  // Intro sequence: auto-dismiss with accessible skip.
  const intro=$("#intro");
  if(intro){const hide=()=>{intro.classList.add("done");setTimeout(()=>intro.remove(),900);};$("#skip-intro")?.addEventListener("click",hide);setTimeout(hide,2700);}

  // Clock
  const clock=$("#hero-clock");
  const updateClock=()=>{if(clock)clock.textContent="LOCAL TIME "+new Intl.DateTimeFormat([], {hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:false}).format(new Date());};
  updateClock();setInterval(updateClock,1000);
  const dateEl=$("#workspace-date"); if(dateEl)dateEl.textContent=new Intl.DateTimeFormat([], {weekday:"long",year:"numeric",month:"long",day:"numeric"}).format(new Date()).toUpperCase();

  // Three.js interactive core, gracefully falls back to CSS atmosphere.
  const canvas=$("#universe-canvas");
  if(canvas && window.THREE && !matchMedia("(prefers-reduced-motion: reduce)").matches){
    try{
      const renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));
      const scene=new THREE.Scene();const camera=new THREE.PerspectiveCamera(45,1,.1,100);camera.position.set(0,0,8);
      const group=new THREE.Group();scene.add(group);
      const coreGeo=new THREE.IcosahedronGeometry(1.12,2);
      const coreMat=new THREE.MeshStandardMaterial({color:0x0c3345,metalness:.8,roughness:.22,emissive:0x006b83,emissiveIntensity:.65,wireframe:false});
      const core=new THREE.Mesh(coreGeo,coreMat);group.add(core);
      const wire=new THREE.Mesh(new THREE.IcosahedronGeometry(1.25,1),new THREE.MeshBasicMaterial({color:0x00eaff,wireframe:true,transparent:true,opacity:.42}));group.add(wire);
      const ringMat=new THREE.MeshBasicMaterial({color:0x3478ff,transparent:true,opacity:.55});
      const ring1=new THREE.Mesh(new THREE.TorusGeometry(1.75,.008,8,180),ringMat);ring1.rotation.x=1.1;group.add(ring1);
      const ring2=new THREE.Mesh(new THREE.TorusGeometry(2.05,.006,8,180),new THREE.MeshBasicMaterial({color:0x925cff,transparent:true,opacity:.5}));ring2.rotation.y=1.2;group.add(ring2);
      const light=new THREE.PointLight(0x00eaff,2.5,10);light.position.set(2,2,3);scene.add(light);scene.add(new THREE.AmbientLight(0x8aaaff,.55));
      const count=900, positions=new Float32Array(count*3);for(let i=0;i<count;i++){const r=2.4+Math.random()*4,a=Math.random()*Math.PI*2,b=Math.acos(2*Math.random()-1);positions[i*3]=r*Math.sin(b)*Math.cos(a);positions[i*3+1]=r*Math.sin(b)*Math.sin(a);positions[i*3+2]=r*Math.cos(b);}
      const pgeo=new THREE.BufferGeometry();pgeo.setAttribute("position",new THREE.BufferAttribute(positions,3));const stars=new THREE.Points(pgeo,new THREE.PointsMaterial({color:0x8cefff,size:.018,transparent:true,opacity:.8}));scene.add(stars);
      let mx=0,my=0;window.addEventListener("pointermove",e=>{mx=(e.clientX/innerWidth-.5)*.35;my=(e.clientY/innerHeight-.5)*.25;},{passive:true});
      const resize=()=>{const w=canvas.clientWidth,h=canvas.clientHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.position.x=innerWidth<700?0:1.05;camera.updateProjectionMatrix();};resize();window.addEventListener("resize",resize);
      const animate=()=>{requestAnimationFrame(animate);group.rotation.y+=.0025;group.rotation.x+=.0008;wire.rotation.y-=.0015;ring1.rotation.z+=.0018;ring2.rotation.x-=.001;stars.rotation.y+=.00015;camera.position.x+=(mx-camera.position.x*.03)*.025;camera.position.y+=(-my-camera.position.y*.03)*.025;camera.lookAt(0,0,0);renderer.render(scene,camera);};animate();
    }catch(e){canvas.style.opacity=".15";}
  }

  // Cursor glow and reveal effects
  const glow=$(".cursor-glow");window.addEventListener("pointermove",e=>{if(glow){glow.style.left=e.clientX+"px";glow.style.top=e.clientY+"px";}},{passive:true});
  const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");revealObserver.unobserve(entry.target);}}),{threshold:.12});
  $$(".reveal").forEach(el=>revealObserver.observe(el));
  $$(".magnetic").forEach(el=>{el.addEventListener("pointermove",e=>{const r=el.getBoundingClientRect();el.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.07}px,${(e.clientY-r.top-r.height/2)*.12}px)`;});el.addEventListener("pointerleave",()=>el.style.transform="");});

  // Command palette
  const palette=$("#command-palette"), input=$("#command-input"), results=$("#command-results");
  const openPalette=()=>{if(!palette)return;palette.classList.add("open");palette.setAttribute("aria-hidden","false");input?.focus();renderCommands("");};
  const closePalette=()=>{palette?.classList.remove("open");palette?.setAttribute("aria-hidden","true");};
  $("#command-open")?.addEventListener("click",openPalette);$("#command-close")?.addEventListener("click",closePalette);
  document.addEventListener("keydown",e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();openPalette();}if(e.key==="Escape")closePalette();});
  function renderCommands(q){if(!results)return;const matches=routes.filter(r=>r[0].toLowerCase().includes(q.toLowerCase()));results.innerHTML=matches.map(r=>`<a class="command-result" href="${r[1]}"><span>${r[0]}</span><span>↗</span></a>`).join("")||'<div class="command-result">No destination found.</div>';}
  input?.addEventListener("input",e=>renderCommands(e.target.value));
  palette?.addEventListener("click",e=>{if(e.target===palette)closePalette();});

  // Projects archive and detail records
  if(page==="projects"){
    let filter="all";const grid=$("#project-grid"),search=$("#project-search");
    function draw(){const q=(search?.value||"").toLowerCase();const shown=projects.filter(p=>(filter==="all"||p.category===filter)&&[p.name,p.desc,p.tech.join(" ")].join(" ").toLowerCase().includes(q));
      grid.innerHTML=shown.map(p=>`<a class="project-card" href="project.html?id=${p.id}"><div class="project-art"><span class="project-glyph">${p.glyph}</span></div><span class="mono">${p.category.toUpperCase()} / ${p.status.toUpperCase()}</span><h3>${p.name}</h3><p>${p.desc}</p><span class="card-arrow">↗</span></a>`).join("")||'<p class="muted">No matching projects. Try another search.</p>';
      $("#project-count").textContent=`${shown.length.toString().padStart(2,"0")} / ${projects.length.toString().padStart(2,"0")} SPECIMENS DISPLAYED`;
    }
    $$("#project-filters .filter").forEach(b=>b.addEventListener("click",()=>{$$("#project-filters .filter").forEach(x=>x.classList.remove("active"));b.classList.add("active");filter=b.dataset.filter;draw();}));
    search?.addEventListener("input",draw);draw();
  }
  if(page==="project-detail"){
    const id=new URLSearchParams(location.search).get("id");const p=projects.find(x=>x.id===id)||projects[0];
    $("#detail-title").textContent=p.name;$("#detail-subtitle").textContent=p.desc;$("#detail-category").textContent=`ARCHIVE / ${p.category.toUpperCase()}`;$("#detail-heading").textContent="Project overview";$("#detail-description").textContent=p.long;$("#detail-status").textContent=p.status;$("#detail-tech").innerHTML=p.tech.map(t=>`<span class="tag">${t}</span>`).join("");document.title=p.name+" — KAHINOOR // NEXUS";
  }

  // Local assistant demo, deliberately not represented as a live AI service.
  if(page==="ai-lab"){
    const output=$("#assistant-output"),form=$("#assistant-form"),field=$("#assistant-input");
    const reply=(q)=>{const s=q.toLowerCase();if(s.includes("project")||s.includes("idea"))return "Start with a real problem, then design a small prototype that proves one useful idea. The Project Archive includes concepts such as PixelHarbor Studio, StudyGrid, and FlowForge. Pick one, define its audience, and build the smallest meaningful version.";if(s.includes("learn")||s.includes("engineering"))return "A strong learning loop is: understand one concept, write a small example, change it, debug it, and explain it in your own words. Build foundations in programming, data structures, algorithms, web development, and version control. Consistency beats rushing.";if(s.includes("agent")||s.includes("automation"))return "Automation follows defined rules and workflows. An AI agent can interpret context, choose among tools, and adapt its next step. Both need clear boundaries, human oversight, and useful failure handling.";if(s.includes("experiment")||s.includes("evaluate"))return "Define a question, a baseline, and a measurable success criterion. Record the prompt or setup, test with varied examples, inspect failure cases, and document what changed. A useful experiment should be repeatable.";return "Interesting signal. I can help you explore the Nexus, think through a project, or break a technology topic into manageable steps. Try asking about learning software engineering, future web projects, AI agents, or experiment design.";};
    function send(q){if(!q.trim())return;const safe=q.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));output.insertAdjacentHTML("beforeend",`<div class="assistant-msg user"><span class="msg-icon">YOU</span><div><small class="mono">INCOMING TRANSMISSION</small><p>${safe}</p></div></div>`);setTimeout(()=>{const ans=reply(q);output.insertAdjacentHTML("beforeend",`<div class="assistant-msg"><span class="msg-icon">K✳</span><div><small class="mono">NEXUS INTELLIGENCE / DEMO</small><p>${ans}</p></div></div>`);output.scrollTop=output.scrollHeight;},350);field.value="";output.scrollTop=output.scrollHeight;}
    form?.addEventListener("submit",e=>{e.preventDefault();send(field.value);});$$("[data-prompt]").forEach(b=>b.addEventListener("click",()=>send(b.dataset.prompt)));
  }

  // Workflow simulator
  if(page==="automation-lab"){
    const nodes=$$(".workflow-node"),links=$$(".workflow-connector");let running=false;
    $("#run-workflow")?.addEventListener("click",async()=>{if(running)return;running=true;const btn=$("#run-workflow"),status=$("#workflow-status");btn.disabled=true;btn.textContent="EXECUTING...";status.textContent="RUNNING / EVENT RECEIVED";nodes.forEach(n=>n.classList.remove("active"));links.forEach(n=>n.classList.remove("active"));
      for(let i=0;i<nodes.length;i++){nodes[i].classList.add("active");if(i>0)links[i-1].classList.add("active");status.textContent=["RUNNING / TRIGGER DETECTED","RUNNING / LOGIC APPLIED","RUNNING / ACTION COMPLETED"][i];await new Promise(r=>setTimeout(r,850));}
      status.textContent="SUCCESS / WORKFLOW COMPLETED";const history=$("#workflow-history");const time=new Date().toLocaleTimeString();history.insertAdjacentHTML("afterbegin",`<div class="history-item"><span>IDEA CAPTURE → TASK CREATED</span><span>${time} / SUCCESS</span></div>`);btn.disabled=false;btn.innerHTML='RUN WORKFLOW <span>▶</span>';running=false;
    });
  }

  // Workspace: localStorage-backed task CRUD, search, filtering and completion.
  if(page==="workspace"){
    const KEY="kahinoor-nexus-tasks-v1";let tasks=[];try{tasks=JSON.parse(localStorage.getItem(KEY)||"[]");if(!Array.isArray(tasks))tasks=[];}catch(e){tasks=[];}
    const persist=()=>{try{localStorage.setItem(KEY,JSON.stringify(tasks));}catch(e){$("#task-summary").textContent="STORAGE UNAVAILABLE";}};
    const list=$("#task-list"),search=$("#task-search"),filter=$("#task-filter");
    function draw(){const q=(search.value||"").toLowerCase();const f=filter.value;const shown=tasks.filter(t=>(!q||t.text.toLowerCase().includes(q))&&(f==="all"||(f==="done"?t.done:!t.done)));
      list.innerHTML=shown.map(t=>`<div class="task-item ${t.done?"done":""}" data-id="${t.id}"><input class="task-check" type="checkbox" ${t.done?"checked":""} aria-label="Complete task"><span class="task-name">${t.text.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}</span><span class="priority ${t.priority}">${t.priority.toUpperCase()}</span><button class="delete-task" aria-label="Delete task">×</button></div>`).join("")||'<p class="muted" style="padding:20px 5px;font-size:13px">No tasks here. Add one to begin.</p>';
      $("#stat-total").textContent=tasks.length;$("#stat-done").textContent=tasks.filter(t=>t.done).length;$("#stat-open").textContent=tasks.filter(t=>!t.done).length;$("#task-summary").textContent=`${tasks.length} TASK${tasks.length===1?"":"S"} / ${tasks.filter(t=>!t.done).length} ACTIVE`;
    }
    $("#task-form")?.addEventListener("submit",e=>{e.preventDefault();const field=$("#task-input"),text=field.value.trim();if(!text)return;tasks.unshift({id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),text,priority:$("#task-priority").value,done:false});field.value="";persist();draw();});
    list?.addEventListener("change",e=>{if(e.target.matches(".task-check")){const id=e.target.closest(".task-item").dataset.id;const t=tasks.find(x=>x.id===id);if(t){t.done=e.target.checked;persist();draw();}}});
    list?.addEventListener("click",e=>{if(e.target.matches(".delete-task")){const id=e.target.closest(".task-item").dataset.id;tasks=tasks.filter(t=>t.id!==id);persist();draw();}});
    search?.addEventListener("input",draw);filter?.addEventListener("change",draw);$("#clear-completed")?.addEventListener("click",()=>{tasks=tasks.filter(t=>!t.done);persist();draw();});draw();
  }

  // Technology constellation
  if(page==="technology"){
    const info={
      "HTML":["HTML","The structure layer of the web.","Focus: semantic markup, accessible forms, document structure, and meaningful content."],
      "CSS":["CSS","The visual language of the web.","Focus: responsive layouts, design systems, animation, and maintainable styling."],
      "JavaScript":["JavaScript","The interaction and logic layer.","Focus: DOM, events, asynchronous code, APIs, state, and practical browser projects."],
      "C":["C Programming","A foundation in computational thinking.","Focus: memory, pointers, arrays, functions, data structures, and algorithmic problem solving."],
      "Python":["Python","A versatile language for scripting and experimentation.","Focus: core syntax, data handling, automation, and AI-related tooling."],
      "Git":["Git & GitHub","A system for tracking and collaborating on code.","Focus: commits, branches, remotes, pull requests, and clear project history."],
      "Three.js":["Three.js","Real-time 3D graphics in the browser.","Focus: scenes, cameras, geometry, materials, lighting, animation, and performance."],
      "AI tools":["AI Tools","A growing toolkit for intelligent workflows.","Focus: prompt design, evaluation, responsible use, and human-guided automation."]
    };
    $$(".tech-point").forEach(el=>el.addEventListener("click",()=>{$$(".tech-point").forEach(x=>x.classList.remove("active"));el.classList.add("active");const d=info[el.dataset.tech];$("#tech-detail").innerHTML=`<div class="section-kicker mono">TECH NODE / ${el.dataset.tech.toUpperCase()}</div><h3>${d[0]}</h3><p>${d[1]}</p><p>${d[2]}</p>`;}));
  }

  // Contact form validates and opens a prefilled mail draft. No message is silently stored or sent.
  if(page==="contact"){
    $("#contact-form")?.addEventListener("submit",e=>{e.preventDefault();const form=e.currentTarget;if(!form.reportValidity())return;const data=new FormData(form);const name=data.get("name").trim(),email=data.get("email").trim(),subject=data.get("subject"),message=data.get("message").trim();const body=`Name: ${name}\nEmail: ${email}\n\n${message}`;const mailto=`mailto:?subject=${encodeURIComponent("[KAHINOOR // NEXUS] "+subject)}&body=${encodeURIComponent(body)}`;$("#contact-feedback").textContent="Your email app should open with the message prepared. Add the recipient address before sending.";window.location.href=mailto;
    });
  }
})();