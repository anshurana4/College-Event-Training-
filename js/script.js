// ===== Data: one list of events used by every page =====
const events = [
 {id:1,name:"Coding Competition",cat:"technical",date:"2027-02-18",time:"10:00 AM",venue:"Computer Lab 1",desc:"Solve algorithm problems against the clock.",color:"#2c3e66"},
 {id:2,name:"Hackathon",cat:"technical",date:"2027-02-19",time:"9:00 AM",venue:"Innovation Hall",desc:"24 hours to build a working prototype in teams.",color:"#1d6f6f"},
 {id:3,name:"Technical Quiz",cat:"technical",date:"2027-02-18",time:"2:00 PM",venue:"Seminar Hall",desc:"Questions on tech, science and current affairs.",color:"#5b4a8a"},
 {id:4,name:"Gaming Competition",cat:"other",date:"2027-02-20",time:"11:00 AM",venue:"Computer Lab 2",desc:"Squad battles and 1v1 matches.",color:"#8a3b3b"},
 {id:5,name:"Dance Competition",cat:"cultural",date:"2027-02-19",time:"5:00 PM",venue:"Main Auditorium",desc:"Solo and group performances on stage.",color:"#b0573a"},
 {id:6,name:"Singing Competition",cat:"cultural",date:"2027-02-20",time:"4:00 PM",venue:"Main Auditorium",desc:"Show your voice in solo or duet rounds.",color:"#a1478a"},
 {id:7,name:"Photography Competition",cat:"other",date:"2027-02-19",time:"10:30 AM",venue:"Campus Ground",desc:"Capture the theme 'Campus Life' in one frame.",color:"#3d6b3d"},
 {id:8,name:"Debate Competition",cat:"other",date:"2027-02-18",time:"4:00 PM",venue:"Room 204",desc:"Two-sided debate on a surprise topic.",color:"#7a6a1f"}];
const announcements = [
 {t:"Registration closes 10 Feb",d:"Last date to register for all events is 10 February 2027."},
 {t:"Hackathon theme announced",d:"This year's theme is 'Tech for Campus'. Details on the day."},
 {t:"Venue change",d:"The Debate Competition moves to Room 204."}];
const $ = (s) => document.querySelector(s);
const fmtDate = (d) => new Date(d).toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"});

// ===== Mobile navigation + highlight current page =====
const navToggle = $("#navToggle"), nav = $("#mainNav");
navToggle.addEventListener("click", () => nav.classList.toggle("open"));
const page = location.pathname.split("/").pop() || "index.html";
nav.querySelectorAll("a").forEach(a => { if (a.getAttribute("href") === page) a.classList.add("current"); });

// ===== Build an event card =====
function cardHTML(e){
  return `<article class="card" data-cat="${e.cat}">
   <div class="card-img" style="background:${e.color}">${e.name}</div>
   <div class="card-body"><span class="tag">${e.cat}</span><h3>${e.name}</h3><p>${e.desc}</p>
   <p class="meta">${fmtDate(e.date)}, ${e.time}<br>${e.venue}</p>
   <a class="btn" href="events.html?event=${e.id}#register">Register</a></div></article>`;
}

// ===== Homepage: featured events, announcements, countdown =====
if ($("#featuredGrid")) $("#featuredGrid").innerHTML = events.slice(0,4).map(cardHTML).join("");
if ($("#announceGrid")) $("#announceGrid").innerHTML = announcements.map(a => `<article class="card"><div class="card-body"><h3>${a.t}</h3><p>${a.d}</p></div></article>`).join("");
if ($("#countdown")) {
  const target = new Date("2027-02-18T09:00:00");
  const box = $("#countdown");
  function tick(){
    const diff = target - new Date();
    if (diff <= 0){ box.textContent = "The festival has started!"; return; }
    const d = Math.floor(diff/864e5), h = Math.floor(diff%864e5/36e5), m = Math.floor(diff%36e5/6e4), s = Math.floor(diff%6e4/1e3);
    box.innerHTML = [["Days",d],["Hours",h],["Mins",m],["Secs",s]].map(x => `<div><b>${x[1]}</b>${x[0]}</div>`).join("");
  }
  tick(); setInterval(tick, 1000);
}

// ===== Events page: cards + category filter =====
if ($("#eventGrid")) {
  $("#eventGrid").innerHTML = events.map(cardHTML).join("");
  document.querySelectorAll(".filter-btn").forEach(btn => btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    document.querySelectorAll("#eventGrid .card").forEach(c => {
      c.style.display = (btn.dataset.filter === "all" || c.dataset.cat === btn.dataset.filter) ? "" : "none";
    });
  }));
}

// ===== Helpers for form validation =====
function setError(input, msg){ // show or clear an error under a field
  input.classList.toggle("invalid", !!msg);
  input.parentElement.querySelector(".error").textContent = msg;
  return !msg;
}
function showMessage(box, type, text){ box.className = "message " + type; box.textContent = text; }
const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
const phoneOk = (v) => /^[6-9]\d{9}$/.test(v);

// ===== Registration form =====
const regForm = $("#regForm");
if (regForm) {
  const sel = $("#regEvent");
  events.forEach(e => sel.insertAdjacentHTML("beforeend", `<option value="${e.id}">${e.name}</option>`));
  const preset = new URLSearchParams(location.search).get("event"); // set by the Register buttons
  if (preset) sel.value = preset;
  const getSaved = () => { try { return JSON.parse(localStorage.getItem("registrations")) || []; } catch { return []; } };
  const showTotal = () => $("#regTotal").textContent = "Registrations saved in this browser: " + getSaved().length;
  showTotal();

  regForm.addEventListener("submit", (ev) => {
    ev.preventDefault(); // stop page reload
    const f = {name:$("#regName"),email:$("#regEmail"),phone:$("#regPhone"),college:$("#regCollege"),course:$("#regCourse"),event:sel,count:$("#regCount")};
    let ok = true;
    ok = setError(f.name, f.name.value.trim().length < 3 ? "Enter your full name." : "") && ok;
    ok = setError(f.email, !emailOk(f.email.value.trim()) ? "Enter a valid email address." : "") && ok;
    ok = setError(f.phone, !phoneOk(f.phone.value.trim()) ? "Enter a valid 10-digit mobile number." : "") && ok;
    ok = setError(f.college, !f.college.value.trim() ? "Enter your college name." : "") && ok;
    ok = setError(f.course, !f.course.value.trim() ? "Enter your course and year." : "") && ok;
    ok = setError(f.event, !f.event.value ? "Select an event." : "") && ok;
    const n = Number(f.count.value);
    ok = setError(f.count, (n < 1 || n > 10 || !Number.isInteger(n)) ? "Enter 1 to 10 participants." : "") && ok;
    if (!ok) return showMessage($("#regMessage"), "fail", "Please fix the highlighted fields.");

    const list = getSaved();
    list.push({name:f.name.value.trim(),email:f.email.value.trim(),phone:f.phone.value.trim(),college:f.college.value.trim(),
      course:f.course.value.trim(),eventId:f.event.value,team:$("#regTeam").value.trim(),participants:n,time:new Date().toISOString()});
    localStorage.setItem("registrations", JSON.stringify(list));
    showMessage($("#regMessage"), "success", `Thank you, ${f.name.value.trim()}! You are registered for ${events.find(e => e.id == f.event.value).name}.`);
    regForm.reset(); showTotal();
  });
}

// ===== Schedule page: grouped by date =====
if ($("#scheduleBox")) {
  const dates = [...new Set(events.map(e => e.date))].sort();
  $("#scheduleBox").innerHTML = dates.map((d, i) => {
    const rows = events.filter(e => e.date === d).map(e => `<tr><td>${e.time}</td><td>${e.name}</td><td>${e.venue}</td></tr>`).join("");
    return `<section class="sched-day"><h2>Day ${i+1}: ${fmtDate(d)}</h2><div class="table-wrap"><table><tr><th>Time</th><th>Event</th><th>Venue</th></tr>${rows}</table></div></section>`;
  }).join("");
}

// ===== Gallery + lightbox =====
if ($("#galleryGrid")) {
  const shots = ["Opening ceremony","Hackathon night","Dance finals","Band performance","Quiz round","Photo walk","Prize distribution","Gaming arena"];
  const colors = events.map(e => e.color);
  const grid = $("#galleryGrid"), box = $("#lightbox");
  grid.innerHTML = shots.map((s, i) => `<button class="gallery-item" data-i="${i}" style="background:${colors[i]}">${s}</button>`).join("");
  grid.addEventListener("click", (ev) => {
    const b = ev.target.closest(".gallery-item"); if (!b) return;
    $("#lightboxImg").style.background = colors[b.dataset.i];
    $("#lightboxImg").textContent = shots[b.dataset.i];
    $("#lightboxCap").textContent = "Photo " + (Number(b.dataset.i)+1) + " of " + shots.length;
    box.hidden = false;
  });
  const close = () => box.hidden = true;
  $("#lightboxClose").addEventListener("click", close);
  box.addEventListener("click", (ev) => { if (ev.target === box) close(); });
  document.addEventListener("keydown", (ev) => { if (ev.key === "Escape") close(); });
}

// ===== Contact form =====
const contactForm = $("#contactForm");
if (contactForm) contactForm.addEventListener("submit", (ev) => {
  ev.preventDefault();
  const n = $("#cName"), e = $("#cEmail"), m = $("#cMsg");
  let ok = setError(n, n.value.trim().length < 3 ? "Enter your name." : "");
  ok = setError(e, !emailOk(e.value.trim()) ? "Enter a valid email address." : "") && ok;
  ok = setError(m, m.value.trim().length < 10 ? "Message must be at least 10 characters." : "") && ok;
  if (!ok) return showMessage($("#contactMessage"), "fail", "Please fix the highlighted fields.");
  showMessage($("#contactMessage"), "success", "Message sent (demo only, nothing is stored or emailed). Thank you!");
  contactForm.reset();
});
