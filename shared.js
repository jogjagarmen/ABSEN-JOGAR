/* ====== PENGATURAN (edit di sini, SAMA untuk kedua aplikasi) ====== */
const CFG={
  DB_URL:"https://absen-jogar-default-rtdb.asia-southeast1.firebasedatabase.app",            // isi URL Firebase Realtime Database, contoh: "https://jogja-garmen-default-rtdb.asia-southeast1.firebasedatabase.app"
  PIN:"1234",           // PIN masuk dashboard atasan (ganti!)
  LAT:-7.828692334682494, LNG:110.37172361391347, RADIUS:150, // radius absen (meter)
  NAMA:"Jogja Garmen"
};
const DEF=[["SAIFUL","Karyawan"],["DANANG","Karyawan"],["NAFIS","Karyawan"],["ELI","Karyawan"],["MBA ANA","Karyawan"],
["MAS YADI","Operator Bordir"],["MAS IMAM","Operator Bordir"],["MAS ADI","Operator Bordir"],["MAS AGUNG","Operator Bordir"],["PAK DONI","Operator Bordir"],["MAS DIKA","Operator Bordir"]];
const db={
  async get(p){
    if(CFG.DB_URL){const r=await fetch(CFG.DB_URL.replace(/\/$/,'')+'/'+p+'.json',{cache:'no-store'});if(!r.ok)throw 0;return r.json()}
    let o=JSON.parse(localStorage.jg||'{}');for(const k of p.split('/'))o=o?.[k];return o??null},
  async put(p,v){
    if(CFG.DB_URL){const r=await fetch(CFG.DB_URL.replace(/\/$/,'')+'/'+p+'.json',{method:'PUT',body:JSON.stringify(v)});if(!r.ok)throw 0;return}
    const t=JSON.parse(localStorage.jg||'{}'),a=p.split('/'),l=a.pop();let o=t;for(const k of a)o=o[k]??={};
    v===null?delete o[l]:o[l]=v;localStorage.jg=JSON.stringify(t)}
};
const $=s=>document.querySelector(s),pad=n=>String(n).padStart(2,'0');
const key=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const HARI=['Sen','Sel','Rab','Kam','Jum','Sab','Min'];
const BLN=['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];
function week(off=0){const d=new Date();d.setDate(d.getDate()-((d.getDay()+6)%7)+off*7);return[...Array(7)].map((_,i)=>{const x=new Date(d);x.setDate(d.getDate()+i);return x})}
function toast(m){const t=$('#toast');t.textContent=m;t.style.opacity=1;clearTimeout(t.h);t.h=setTimeout(()=>t.style.opacity=0,3500)}
async function loadEmps(){let e=await db.get('karyawan');if(!e){e={};DEF.forEach((x,i)=>e['e'+i]={nama:x[0],kat:x[1]});await db.put('karyawan',e)}return e}
const BASE_CSS=`:root{--g:#009443;--gl:#e6f5ec;--bg:#f6f8f7;--t:#12201a;--m:#6b7a72;--b:#e3e9e5}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--t);font:15px/1.4 system-ui,-apple-system,"Segoe UI",sans-serif}
.wrap{max-width:460px;margin:0 auto;padding:20px}.card{background:#fff;border:1px solid var(--b);border-radius:16px;padding:16px;margin-bottom:14px}
button{font:inherit;cursor:pointer;border:0;border-radius:12px;padding:13px 16px;font-weight:600}.p{background:var(--g);color:#fff}.s{background:var(--gl);color:var(--g)}
input,select,textarea{font:inherit;width:100%;padding:12px;border:1px solid var(--b);border-radius:12px;background:#fff}
h1{font-size:20px;margin:0}h2{font-size:13px;color:var(--m);text-transform:uppercase;letter-spacing:.06em;margin:18px 0 8px}.m{color:var(--m);font-size:13px}
.tag{display:inline-block;padding:3px 10px;border-radius:99px;font-size:12px;font-weight:600}.hadir{background:var(--gl);color:var(--g)}.izin{background:#fff4dc;color:#a36a00}.cuti{background:#e3efff;color:#1f5fbf}.none{background:#f0f2f1;color:var(--m)}
#toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:#12201a;color:#fff;padding:12px 18px;border-radius:12px;opacity:0;transition:.3s;max-width:90%;text-align:center;pointer-events:none}`;

function demoBanner(){if(CFG.DB_URL)return;const d=document.createElement('div');d.style.cssText='background:#fff4dc;color:#a36a00;padding:8px 12px;font-size:12px;text-align:center;position:sticky;top:0;z-index:5';d.textContent='MODE DEMO: DB_URL belum diisi, data hanya tersimpan di perangkat ini dan TIDAK terkirim ke dashboard.';document.body.prepend(d)}
