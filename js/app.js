/* Meridian Health HMS - complete clinic modules (localStorage demo) */
(function(){
"use strict";
var TODAY=new Date().toISOString().slice(0,10);
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
var M=[
["patients","Patients",["name","age","gender","phone","blood","address","status"]],
["doctors","Doctors",["name","specialty","phone","email","fee","status"]],
["schedules","Doctor schedules",["doctor","day","start","end","room","status"]],
["appointments","Appointments",["patient","doctor","date","time","reason","status"]],
["tokens","Tokens",["token","patient","doctor","date","status"]],
["visits","Visits",["patient","doctor","date","type","notes","status"]],
["vitals","Vitals",["patient","date","bp","pulse","temp","weight","spo2"]],
["diagnoses","Diagnoses",["patient","doctor","date","diagnosis","icd","status"]],
["prescriptions","Prescriptions",["patient","doctor","date","medicine","dosage","days","status"]],
["medicines","Medicines",["name","form","strength","stock","price","expiry","status"]],
["labs","Lab requests",["patient","doctor","date","test","result","status"]],
["documents","Patient documents",["patient","title","type","date","file","status"]],
["followups","Follow-ups",["patient","doctor","due","reason","status"]],
["services","Services/fees",["name","category","fee","duration","status"]],
["invoices","Invoices",["number","patient","date","service","amount","status"]],
["payments","Payments",["invoice","patient","date","method","amount","status"]],
["expenses","Expenses",["date","category","description","amount","paidTo","status"]],
["certificates","Certificates",["patient","doctor","date","type","days","status"]],
["users","Users/roles",["name","email","role","branch","status"]],
["branches","Branches",["name","city","address","phone","status"]],
["settings","Settings",["clinic","currency","phone","email","address","status"]],
["notifications","Notifications",["date","title","message","audience","status"]],
["audit","Audit log",["date","user","module","action","detail"]],
["messages","Contact messages",["date","name","email","message","status"]]
];
var P=["Ayesha Khan","Bilal Ahmed","Fatima Noor","Usman Tariq","Hira Shahid","Ali Raza"],D=["Dr. Sara Malik","Dr. Omar Farooq","Dr. Nadia Iqbal"];
function rows(a){return a.map(function(r,i){r.id=i+1;return r;});}
var SEED={
patients:rows(P.map(function(n,i){return{name:n,age:24+i*6,gender:i%2?"Male":"Female",phone:"0300-100000"+i,blood:["O+","A+","B+","AB+","O-","A-"][i],address:"Lahore",status:"Active"};})),
doctors:rows(D.map(function(n,i){return{name:n,specialty:["General Physician","Cardiologist","Pediatrician"][i],phone:"0321-200000"+i,email:"doctor"+(i+1)+"@meridian.example",fee:2000+i*1000,status:"Active"};})),
schedules:rows(D.map(function(n,i){return{doctor:n,day:["Monday","Tuesday","Wednesday"][i],start:"09:00",end:"13:00",room:"Room "+(i+1),status:"Active"};})),
appointments:rows(P.slice(0,4).map(function(n,i){return{patient:n,doctor:D[i%3],date:TODAY,time:"0"+(9+i)+":00",reason:"Consultation",status:"Booked"};})),
tokens:rows(P.slice(0,4).map(function(n,i){return{token:"T-"+(i+1),patient:n,doctor:D[i%3],date:TODAY,status:i?"Waiting":"Called"};})),
visits:rows(P.slice(0,3).map(function(n,i){return{patient:n,doctor:D[i],date:TODAY,type:"OPD",notes:"Reviewed and advised",status:"Completed"};})),
vitals:rows(P.slice(0,3).map(function(n,i){return{patient:n,date:TODAY,bp:"120/80",pulse:72+i,temp:"98.6",weight:60+i*5,spo2:"98%"};})),
diagnoses:rows(P.slice(0,3).map(function(n,i){return{patient:n,doctor:D[i],date:TODAY,diagnosis:["Hypertension","Migraine","Seasonal flu"][i],icd:["I10","G43","J11"][i],status:"Active"};})),
prescriptions:rows(P.slice(0,3).map(function(n,i){return{patient:n,doctor:D[i],date:TODAY,medicine:["Amlodipine","Paracetamol","Cetirizine"][i],dosage:"1 tablet twice daily",days:7,status:"Active"};})),
medicines:rows([["Paracetamol","Tablet","500mg",500,50,"2027-12-31"],["Amlodipine","Tablet","5mg",300,120,"2027-06-30"],["Cetirizine","Tablet","10mg",200,80,"2027-03-31"]].map(function(a){return{name:a[0],form:a[1],strength:a[2],stock:a[3],price:a[4],expiry:a[5],status:"In stock"};})),
labs:rows(P.slice(0,3).map(function(n,i){return{patient:n,doctor:D[i],date:TODAY,test:["CBC","Lipid profile","HbA1c"][i],result:i?"":"Normal",status:i?"Pending":"Completed"};})),
documents:rows(P.slice(0,3).map(function(n,i){return{patient:n,title:["CNIC copy","Lab report","Referral letter"][i],type:"PDF",date:TODAY,file:"document-"+(i+1)+".pdf",status:"Filed"};})),
followups:rows(P.slice(0,3).map(function(n,i){return{patient:n,doctor:D[i],due:TODAY,reason:"Review progress",status:"Due"};})),
services:rows([["Consultation","OPD",2000,"20 min"],["ECG","Diagnostics",1500,"15 min"],["Blood test (CBC)","Lab",800,"10 min"]].map(function(a){return{name:a[0],category:a[1],fee:a[2],duration:a[3],status:"Active"};})),
invoices:rows(P.slice(0,3).map(function(n,i){return{number:"INV-100"+(i+1),patient:n,date:TODAY,service:"Consultation",amount:2000+i*500,status:i?"Unpaid":"Paid"};})),
payments:rows([{invoice:"INV-1001",patient:P[0],date:TODAY,method:"Cash",amount:2000,status:"Paid"},{invoice:"INV-1002",patient:P[1],date:TODAY,method:"Card",amount:1000,status:"Paid"}]),
expenses:rows([{date:TODAY,category:"Supplies",description:"Clinic supplies",amount:5000,paidTo:"MedSupply",status:"Paid"},{date:TODAY,category:"Utilities",description:"Electricity bill",amount:18000,paidTo:"LESCO",status:"Paid"}]),
certificates:rows(P.slice(0,2).map(function(n,i){return{patient:n,doctor:D[i],date:TODAY,type:"Medical leave",days:2+i,status:"Issued"};})),
users:rows([{name:"Shireen",email:"admin@meridian.example",role:"Admin",branch:"Main",status:"Active"},{name:"Sara Malik",email:"doctor1@meridian.example",role:"Doctor",branch:"Main",status:"Active"},{name:"Reception Desk",email:"front@meridian.example",role:"Receptionist",branch:"Main",status:"Active"}]),
branches:rows([{name:"Main",city:"Lahore",address:"Main Boulevard",phone:"042-1000000",status:"Active"},{name:"North",city:"Lahore",address:"North Avenue",phone:"042-2000000",status:"Active"}]),
settings:rows([{clinic:"Sehat Clinic",currency:"PKR",phone:"042-1000000",email:"info@sehatclinic.example",address:"Lahore",status:"Active"}]),
notifications:rows([{date:TODAY,title:"Clinic hours",message:"OPD open 9am to 1pm",audience:"All staff",status:"Unread"},{date:TODAY,title:"Lab reminder",message:"Pending lab requests to review",audience:"Doctors",status:"Unread"}]),
audit:rows([{date:TODAY,user:"Admin",module:"System",action:"Seed",detail:"Sample data loaded"}]),
messages:rows([{date:TODAY,name:"Visitor",email:"visitor@example.com",message:"Please share consultation timings.",status:"New"},{date:TODAY,name:"Patient enquiry",email:"enquiry@example.com",message:"Do you offer ECG?",status:"New"}])
};
var KEY="meridianHealthV3",db;
try{db=JSON.parse(localStorage.getItem(KEY));}catch(e){db=null;}
if(!db||!db.patients){db=JSON.parse(JSON.stringify(SEED));save();}
function save(){localStorage.setItem(KEY,JSON.stringify(db));}
function audit(mod,act,detail){db.audit.unshift({id:Date.now()+Math.random(),date:new Date().toLocaleString(),user:"Admin",module:mod,action:act,detail:detail});}
function mod(k){for(var i=0;i<M.length;i++)if(M[i][0]===k)return M[i];return null;}
function money(n){return "PKR "+Number(n||0).toLocaleString();}
function sum(k,f,ok){return db[k].filter(function(r){return !ok||ok(r);}).reduce(function(s,r){return s+(Number(r[f])||0);},0);}
var style=document.createElement("style");
style.textContent="#nav a{display:block;padding:7px 10px;border-radius:8px;color:inherit;text-decoration:none}#nav a.active,#nav a:hover{background:#e7f0ec}.mh-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:14px}.mh-card{background:#fff;border:1px solid #ddd6c9;border-radius:14px;padding:18px}.mh-card b{font-size:28px;display:block}.mh-table{width:100%;border-collapse:collapse;background:#fff}.mh-table th,.mh-table td{padding:9px;border-bottom:1px solid #eee;text-align:left;font-size:14px}.mh-btn{background:#176b4d;color:#fff;border:0;border-radius:9px;padding:8px 14px;cursor:pointer;margin:2px}.mh-btn.ghost{background:#eef3f0;color:#173}.mh-btn.danger{background:#b42318}.mh-in{padding:9px;border:1px solid #ccc;border-radius:9px;margin:4px 0;width:100%}.mh-modal{position:fixed;inset:0;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;z-index:99}.mh-box{background:#fff;border-radius:16px;padding:22px;width:min(560px,92vw);max-height:90vh;overflow:auto}.mh-err{color:#b42318;font-weight:600}";
document.head.appendChild(style);
function nav(cur){
 var h='<a href="#/" class="'+(!cur?"active":"")+'">🏠 Dashboard</a>';
 M.forEach(function(m){h+='<a href="#/'+m[0]+'" class="'+(cur===m[0]?"active":"")+'">'+esc(m[1])+'</a>';});
 document.getElementById("nav").innerHTML=h;
}
function dashboard(){
 var inv=sum("invoices","amount",function(r){return r.status!=="Cancelled";}),pay=sum("payments","amount",function(r){return r.status!=="Reversed";}),exp=sum("expenses","amount",function(r){return r.status!=="Cancelled";});
 var cards=[["Patients",db.patients.length],["Doctors",db.doctors.length],["Appointments today",db.appointments.filter(function(r){return r.date===TODAY&&r.status!=="Cancelled";}).length],["Tokens today",db.tokens.filter(function(r){return r.date===TODAY;}).length],["Pending lab requests",db.labs.filter(function(r){return r.status==="Pending";}).length],["Follow-ups due",db.followups.filter(function(r){return r.status==="Due";}).length],["Total invoiced",money(inv)],["Payments received",money(pay)],["Expenses",money(exp)],["Outstanding balance",money(inv-pay)]];
 return "<h1>Sehat Clinic dashboard</h1><p>Sehat Clinic — all clinic modules. Totals are computed from saved data (localStorage).</p><div class='mh-cards'>"+cards.map(function(c){return "<div class='mh-card'><b>"+esc(c[1])+"</b>"+esc(c[0])+"</div>";}).join("")+"</div><h2>Modules</h2><p>"+M.map(function(m){return esc(m[1]);}).join(" · ")+"</p>";
}
var curKey=null,query="";
function listView(m){
 var rows=db[m[0]].filter(function(r){return JSON.stringify(r).toLowerCase().indexOf(query.toLowerCase())>-1;});
 var financial=["invoices","payments","expenses"].indexOf(m[0])>-1;
 var h="<h1>"+esc(m[1])+"</h1>";
 if(m[0]==="audit")h+="<p>Read-only — entries are created automatically for every add, edit, delete and cancel/reverse.</p>";
 h+="<p><input id='mhSearch' class='mh-in' style='max-width:340px' placeholder='Search "+esc(m[1])+"…' value='"+esc(query)+"'>";
 if(m[0]!=="audit")h+=" <button class='mh-btn' id='mhAdd'>+ Add</button>";
 h+="</p><div style='overflow:auto'><table class='mh-table'><thead><tr>"+m[2].map(function(f){return "<th>"+esc(f)+"</th>";}).join("")+"<th>Actions</th></tr></thead><tbody>";
 if(!rows.length)h+="<tr><td colspan='"+(m[2].length+1)+"'>No records found.</td></tr>";
 rows.forEach(function(r){
  h+="<tr>"+m[2].map(function(f){return "<td>"+esc(r[f])+"</td>";}).join("")+"<td>";
  if(m[0]!=="audit"){
   h+="<button class='mh-btn ghost' data-edit='"+r.id+"'>Edit</button>";
   if(financial){if(r.status!=="Cancelled"&&r.status!=="Reversed")h+="<button class='mh-btn danger' data-cancel='"+r.id+"'>"+(m[0]==="payments"?"Reverse":"Cancel")+"</button>";}
   else h+="<button class='mh-btn danger' data-del='"+r.id+"'>Delete</button>";
   if(m[0]==="notifications"||m[0]==="messages")h+="<button class='mh-btn ghost' data-read='"+r.id+"'>Mark read</button>";
  }
  h+="</td></tr>";
 });
 return h+"</tbody></table></div>";
}
function modal(html){var d=document.createElement("div");d.className="mh-modal";d.innerHTML="<div class='mh-box'>"+html+"</div>";document.body.appendChild(d);return d;}
function fieldType(f){if(f==="date"||f==="due"||f==="expiry")return"date";if(f==="time"||f==="start"||f==="end")return"time";if(["age","fee","amount","stock","price","days"].indexOf(f)>-1)return"number";if(f==="email")return"email";return"text";}
function form(m,rec){
 var d=modal("<h2>"+(rec?"Edit":"Add")+" — "+esc(m[1])+"</h2><form id='mhForm'>"+m[2].map(function(f){
  var v=rec?rec[f]:"";if(!rec&&(f==="date"||f==="due"))v=TODAY;
  return "<label>"+esc(f)+"<input class='mh-in' name='"+f+"' type='"+fieldType(f)+"' value='"+esc(v)+"'></label>";
 }).join("")+"<p class='mh-err' id='mhErr'></p><button class='mh-btn' type='submit'>Save</button> <button class='mh-btn ghost' type='button' id='mhClose'>Cancel</button></form>");
 d.querySelector("#mhClose").onclick=function(){d.remove();};
 d.querySelector("#mhForm").onsubmit=function(e){
  e.preventDefault();var data=rec||{id:Date.now()};
  m[2].forEach(function(f){data[f]=d.querySelector("[name='"+f+"']").value.trim();});
  if(!data[m[2][0]]){d.querySelector("#mhErr").textContent="Please fill the first field.";return;}
  if(m[0]==="appointments"){
   var clash=db.appointments.some(function(r){return r.id!==data.id&&r.doctor===data.doctor&&r.date===data.date&&r.time===data.time&&r.status!=="Cancelled";});
   if(clash){d.querySelector("#mhErr").textContent="Double booking blocked: "+data.doctor+" already has an appointment on "+data.date+" at "+data.time+".";return;}
  }
  if(m[0]==="tokens"&&!data.token)data.token="T-"+(db.tokens.filter(function(r){return r.doctor===data.doctor&&r.date===data.date;}).length+1);
  if(!rec)db[m[0]].unshift(data);
  audit(m[1],rec?"Edit":"Add",String(data[m[2][0]]));save();d.remove();render();
 };
}
function confirmBox(title,body,btn,fn){
 var d=modal("<h2>"+esc(title)+"</h2><p>"+esc(body)+"</p><button class='mh-btn danger' id='mhYes'>"+esc(btn)+"</button> <button class='mh-btn ghost' id='mhNo'>Keep it</button>");
 d.querySelector("#mhNo").onclick=function(){d.remove();};
 d.querySelector("#mhYes").onclick=function(){fn();d.remove();render();};
}
function reasonBox(m,rec){
 var label=m[0]==="payments"?"Reversed":"Cancelled";
 var d=modal("<h2>"+label+" — reason required</h2><p>This record will be kept, marked "+label+", never erased.</p><label>Reason<textarea class='mh-in' id='mhReason'></textarea></label><p class='mh-err' id='mhErr'></p><button class='mh-btn danger' id='mhYes'>Confirm "+label+"</button> <button class='mh-btn ghost' id='mhNo'>Back</button>");
 d.querySelector("#mhNo").onclick=function(){d.remove();};
 d.querySelector("#mhYes").onclick=function(){
  var reason=d.querySelector("#mhReason").value.trim();
  if(!reason){d.querySelector("#mhErr").textContent="A reason is required.";return;}
  rec.status=label;rec.reason=reason;audit(m[1],label,String(rec[m[2][0]])+": "+reason);save();d.remove();render();
 };
}
function render(){
 var key=(location.hash||"#/").slice(2).split("/")[0];
 if(key!==curKey)query="";
 curKey=key;nav(key);
 var m=mod(key),main=document.getElementById("main");
 document.getElementById("crumb").textContent=m?m[1]:"Dashboard";
 main.innerHTML="<div style='padding:22px'>"+(m?listView(m):dashboard())+"</div>";
 var s=document.getElementById("mhSearch");
 if(s)s.oninput=function(){query=s.value;var pos=s.selectionStart;render();var n=document.getElementById("mhSearch");n.focus();n.setSelectionRange(pos,pos);};
 var add=document.getElementById("mhAdd");if(add)add.onclick=function(){form(m,null);};
 main.querySelectorAll("[data-edit]").forEach(function(b){b.onclick=function(){form(m,db[m[0]].find(function(r){return String(r.id)===b.dataset.edit;}));};});
 main.querySelectorAll("[data-del]").forEach(function(b){b.onclick=function(){confirmBox("Delete this record?","This will permanently delete the record from "+m[1]+".","Delete",function(){db[m[0]]=db[m[0]].filter(function(r){return String(r.id)!==b.dataset.del;});audit(m[1],"Delete","Record "+b.dataset.del);save();});};});
 main.querySelectorAll("[data-cancel]").forEach(function(b){b.onclick=function(){reasonBox(m,db[m[0]].find(function(r){return String(r.id)===b.dataset.cancel;}));};});
 main.querySelectorAll("[data-read]").forEach(function(b){b.onclick=function(){var r=db[m[0]].find(function(x){return String(x.id)===b.dataset.read;});r.status="Read";audit(m[1],"Mark read",String(r[m[2][1]]||r.id));save();render();};});
}
window.addEventListener("hashchange",render);
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",render);else render();
})();
