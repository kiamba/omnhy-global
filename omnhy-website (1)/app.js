
const data={
"HR":["Your people, paid correctly, supported and performing.",[
["Pay & Tax Ops","Payroll processing",["Monthly payroll and payslips","Tax and statutory deductions"]],
["Compliance Checkups","HR audits",["Contracts and staff file review","Policy and employment law gap report"]],
["Review & KPI Suites","Performance management",["Goals and KPIs for each role","Appraisal cycles and feedback"]],
["People Ops Systems","HR administration",["Leave, records and onboarding","HR policies and staff handbook"]],
["Talent Playbooks","Recruitment",["Role profiles and sourcing","Shortlisting and interviews"]],
["Candidate Scorecards","Competency assessments",["Skills tests matched to the role","Side-by-side scoring"]]]],
"IT":["Systems built around the way you work.",[
["Websites","Custom-made",["Company sites and online portals","Hosting and upkeep"],"https://omnhy.com/","View a sample website"],
["Mobile apps","Android and iOS",["Customer and staff apps","Design through to launch"],"https://play.google.com/store/apps/details?id=com.techisa.challenge&hl=en","See 1000 Challenge on Google Play"],
["School ERP","For schools",["Admissions and student records","Fees, exams and timetables","Parent communication"]],
["Hospital ERP","For hospitals and clinics",["Patient records and appointments","Pharmacy and laboratory","Billing"]],
["SACCO system","For savings and credit societies",["Member records and contributions","Loans and repayments","Statements and reports"]],
["Desktop applications","Software for your office",["Built for your workflow","Data migration and training"]],
["Networks","Reliable connectivity",["Cabling, Wi-Fi and servers","Security and maintenance"]],
["CCTV","Watch over your premises",["Site survey and installation","Remote viewing and servicing"]]]],
"Finance":["Clean books, met deadlines and payroll you can trust.",[
["Finance audit","Know where you stand",["Review of records and controls","Findings with practical fixes"]],
["Tax compliance","File on time",["Corporate, sales and payroll tax returns","Electronic invoicing support"]],
["Payroll management","Run by our team",["Calculations and statutory remittances","Payroll reconciliations"]],
["Payroll system","Run it yourself",["Software setup for your staff","Training and support"]]]]};
const $=s=>document.querySelector(s),tabs=$('.tabs'),chosen=new Set(load());
function load(){try{return JSON.parse(localStorage.getItem('chosen'))||[]}catch(e){return []}}
function note(){const p=$('#picked');if(p&&chosen.size)p.textContent='Selected: '+[...chosen].join(', ')}
function show(k,box=$('#cards')){
 [...(tabs?tabs.children:[])].forEach(b=>b.setAttribute('aria-selected',b.textContent===k));
 if(box.id==='cards')$('#intro').textContent=data[k][0];box.innerHTML='';
 data[k][1].forEach(([t,s,l,u,n])=>{
  const id=k+': '+t,d=document.createElement('article');d.className='card';
  d.innerHTML=`<h3>${t}</h3><p>${s}</p><details><summary>What’s included</summary><ul>${l.map(x=>'<li>'+x+'</li>').join('')}</ul></details>${u?`<p><a href="${u}" target="_blank" rel="noopener">${n}</a></p>`:''}<button></button>`;
  const b=d.querySelector('button'),paint=()=>{b.textContent=chosen.has(id)?'Added to enquiry':'Add to enquiry';b.setAttribute('aria-pressed',chosen.has(id))};
  b.onclick=()=>{chosen.has(id)?chosen.delete(id):chosen.add(id);paint();try{localStorage.setItem('chosen',JSON.stringify([...chosen]))}catch(e){}};
  paint();box.append(d)})}
if(tabs)['HR','Finance'].forEach(k=>{const b=document.createElement('button');b.role='tab';b.textContent=k;b.onclick=()=>show(k);tabs.append(b)});if($('#it'))show('IT',$('#it'));if(tabs)show('HR');note();

if($('#copy'))$('#copy').onclick=async()=>{
 const text=`Enquiry from: ${$('#name').value}\nContact: ${$('#contact').value}\nServices: ${[...chosen].join(', ')||'Not selected'}\n${$('#msg').value}`;
 $('#out').value=text;$('#out').hidden=false;
 try{await navigator.clipboard.writeText(text);$('#status').textContent='Copied. Paste it into an email or WhatsApp to us.'}
 catch(e){$('#out').select();$('#status').textContent='Select the text below and copy it.'}};
document.querySelectorAll('.photo input').forEach(i=>i.onchange=()=>{const f=i.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{const m=new Image();m.src=r.result;m.alt='';i.parentNode.querySelector('img')?.remove();i.parentNode.prepend(m);i.parentNode.classList.add('on')};r.readAsDataURL(f)});

if($('#mail'))$('#mail').onclick=()=>{location.href='mailto:consult@omnhy.com?subject=Website%20enquiry&body='+encodeURIComponent(`Name: ${$('#name').value}\nContact: ${$('#contact').value}\nServices: ${[...chosen].join(', ')}\n${$('#msg').value}`)};

if(location.protocol==='file:')document.querySelectorAll('a[href$="/"]').forEach(a=>a.setAttribute('href',a.getAttribute('href')+'index.html'));
