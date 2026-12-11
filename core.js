/* Servia · núcleo: utilidades, formatos, estado, persistencia y reglas de dominio */
'use strict';
const K='servia_v1',$=(s,r=document)=>r.querySelector(s),esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad=n=>String(n).padStart(2,'0'),ymd=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate()),hoy=()=>ymd(new Date()),add=(f,n)=>{const d=new Date(f+'T12:00:00');d.setDate(d.getDate()+n);return ymd(d)};
const ft=f=>f?f.slice(8,10)+'/'+f.slice(5,7)+'/'+f.slice(0,4):'—',fm=n=>'$ '+Number(n||0).toLocaleString('es-AR',{maximumFractionDigits:2}),r2=n=>Math.round((n+Number.EPSILON)*100)/100,sum=(a,f)=>r2(a.reduce((s,x)=>s+f(x),0));
const num=s=>{if(typeof s==='number')return s;let t=String(s==null?'':s).trim().replace(/[$\s]/g,'');if(!t)return null;if(t.includes(','))t=t.replace(/\./g,'').replace(',','.');else if(/^-?[1-9]\d{0,2}(\.\d{3})+$/.test(t))t=t.replace(/\./g,'');return /^-?(\d+\.?\d*|\.\d+)$/.test(t)?parseFloat(t):null};
const ES=['Pendiente','Programada','En proceso','En espera de repuestos','Finalizada','Cancelada'],ABI=ES.slice(0,4),EC={Pendiente:'warn',Programada:'info','En proceso':'info','En espera de repuestos':'warn',Finalizada:'good',Cancelada:'mute',Aprobado:'good',Rechazado:'bad',Vencido:'bad'};
const TIPOS=['Reparación','Mantenimiento','Instalación','Diagnóstico','Soporte informático'],MEDIOS=['Efectivo','Transferencia','Débito','Crédito','Mercado Pago'];
let S,UI={v:'panel',q:'',f:'',per:'30'};
function save(){try{localStorage.setItem(K,JSON.stringify(S))}catch(e){toast('No se pudo guardar: el navegador no tiene espacio o no lo permite.',1)}}
function load(){try{const r=localStorage.getItem(K);if(r){S=JSON.parse(r);return}}catch(e){}S=seed();save()}
/* ---- utilidades de dominio ---- */
const by=(a,id)=>S[a].find(x=>x.id===id),cli=id=>(by('clientes',id)||{}).nombre||'—',tecN=id=>(by('tecnicos',id)||{}).nombre||'Sin asignar',eqN=id=>{const e=by('equipos',id);return e?e.nombre+(e.marca?' · '+e.marca:''):'—'};
const matT=o=>sum(o.mats,m=>m.cant*m.precio),horT=o=>sum(o.horas,h=>h.h*h.tarifa),tot=o=>r2(matT(o)+horT(o)),cob=o=>sum(S.caja.filter(c=>c.ordenId===o.id&&c.tipo==='Ingreso'&&!c.anulado),c=>c.monto),sal=o=>r2(tot(o)-cob(o));
const preT=p=>{const s=sum(p.lineas,l=>l.cant*l.precio);return r2(s-s*p.desc/100)},preE=p=>p.estado==='Pendiente'&&p.validez<hoy()?'Vencido':p.estado;
const abierta=o=>ABI.includes(o.estado),atras=o=>abierta(o)&&o.prog&&o.prog<hoy(),log=(o,t)=>o.hist.push({f:hoy(),t}),nid=k=>S.n[k]++;
const pill=(c,t)=>`<span class="pill ${c||''}">${esc(t)}</span>`,estP=e=>pill(EC[e],e);
function toast(m,bad){const o=$('#toast');if(o)o.remove();const t=document.createElement('div');t.id='toast';t.className='toast'+(bad?' bad':'');t.textContent=m;document.body.appendChild(t);setTimeout(()=>t.remove(),bad?5000:2400)}
