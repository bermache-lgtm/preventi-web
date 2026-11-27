{
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const WA='51938268860', MAIL='consultas@preventiperu.com';
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};

/* cabecera, progreso, volver arriba */
const hdr=$('.hdr'), bar=$('.progress'), top=$('.totop');
const onScroll=()=>{
  const y=scrollY, h=document.documentElement.scrollHeight-innerHeight;
  hdr&&hdr.classList.toggle('solid',y>30);
  bar&&(bar.style.transform=`scaleX(${h>0?y/h:0})`);
  top&&top.classList.toggle('show',y>700);
  if(!reduce){
    $$('.hero .bg').forEach(b=>b.style.translate=`0 ${y*.28}px`);
    $$('.photo img').forEach(im=>{const r=im.parentElement.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight){const p=(r.top+r.height/2-innerHeight/2)/innerHeight;im.style.transform=`translateY(${-8-p*10}%)`}});
  }
};
addEventListener('scroll',onScroll,{passive:true});onScroll();
top&&top.addEventListener('click',()=>scrollTo({top:0,behavior:reduce?'auto':'smooth'}));

/* menú móvil */
const burger=$('.burger');
burger&&burger.addEventListener('click',()=>{const o=hdr.classList.toggle('open');burger.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':''});
$$('.dd>button').forEach(b=>b.addEventListener('click',()=>{const d=b.parentElement;const e=d.classList.toggle('exp');b.setAttribute('aria-expanded',e)}));
addEventListener('keydown',e=>{if(e.key==='Escape'&&hdr.classList.contains('open')){burger.click()}});

/* títulos palabra por palabra */
$$('[data-split]').forEach(h=>{
  const words=h.textContent.trim().split(/\s+/);h.textContent='';
  words.forEach((w,i)=>{const s=document.createElement('span');s.className='split-word';s.style.animationDelay=(.15+i*.08)+'s';s.textContent=w;h.append(s,' ')});
});

/* aparición */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.14,rootMargin:'0px 0px -40px'});
$$('[data-r],.flow').forEach(el=>io.observe(el));
$$('[data-stagger]').forEach(g=>[...g.children].forEach((c,i)=>{c.dataset.r=c.dataset.r||'';c.style.setProperty('--d',i);io.observe(c)}));

/* retícula topográfica en portada */
const ret=$('.reticle');
if(ret){
  const hero=ret.closest('.hero'), out=$('output',ret);
  hero.addEventListener('pointermove',e=>{
    const r=hero.getBoundingClientRect(), x=e.clientX-r.left, y=e.clientY-r.top;
    ret.style.transform=`translate(${x}px,${y}px)`;
    const E=(229000+x*1.37).toFixed(2), N=(8185400-y*1.37).toFixed(2), Z=(2335+((x*7+y*3)%90)/10).toFixed(1);
    out.textContent=`E ${E}  N ${N}\nCota ${Z} m`;
  });
}

/* inclinación suave de tarjetas */
if(!reduce&&matchMedia('(hover:hover)').matches){
  $$('.acard').forEach(c=>{
    c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect(),dx=(e.clientX-r.left)/r.width-.5,dy=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(900px) rotateY(${dx*7}deg) rotateX(${-dy*7}deg) translateY(-4px)`});
    c.addEventListener('pointerleave',()=>c.style.transform='');
  });
}

/* modelo por etapas */
$$('.stepper').forEach(sp=>{
  const btns=$$('.steps button',sp), fill=$('.steps .bar',sp), t=$('.panel h3',sp), p=$('.panel p',sp), lab=$('.panel .n',sp);
  let i=0, timer=null, user=false;
  const go=n=>{
    i=n;btns.forEach((b,k)=>{b.classList.toggle('on',k===i);b.classList.toggle('done',k<i);b.setAttribute('aria-selected',k===i)});
    if(fill)fill.style.width=`calc(${btns.length>1?i/(btns.length-1)*90:0}%)`;
    [lab,t,p].forEach(el=>{if(!el)return;el.classList.remove('fade');void el.offsetWidth;el.classList.add('fade')});
    lab&&(lab.textContent=btns[i].dataset.n);t.textContent=btns[i].dataset.t;p.textContent=btns[i].dataset.p;
  };
  btns.forEach((b,k)=>b.addEventListener('click',()=>{user=true;clearInterval(timer);go(k)}));
  go(0);
  if(!reduce){
    new IntersectionObserver(es=>es.forEach(e=>{clearInterval(timer);if(e.isIntersecting&&!user)timer=setInterval(()=>go((i+1)%btns.length),4200)}),{threshold:.4}).observe(sp);
  }
});

/* pestañas */
$$('[role=tablist]').forEach(tl=>{
  const tabs=$$('[role=tab]',tl);
  const sel=t=>{tabs.forEach(x=>{const on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;$('#'+x.getAttribute('aria-controls')).hidden=!on})};
  tabs.forEach((t,k)=>{t.addEventListener('click',()=>sel(t));t.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){const n=tabs[(k+(e.key==='ArrowRight'?1:tabs.length-1))%tabs.length];n.focus();sel(n)}})});
});

/* transición entre páginas */
$$('a[href]').forEach(a=>{
  const h=a.getAttribute('href');
  if(!h||h.startsWith('#')||/^(https?:|mailto:|tel:)/.test(h)||a.target)return;
  a.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||reduce)return;e.preventDefault();document.body.classList.add('leaving');setTimeout(()=>location.href=h,260)});
});
addEventListener('pageshow',()=>document.body.classList.remove('leaving'));

/* utilidades de mensajes */
const waLink=msg=>`https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;
const mailLink=(sub,msg)=>`mailto:${MAIL}?subject=${encodeURIComponent(sub)}&body=${encodeURIComponent(msg)}`;
const copyBtn=(btn,txt)=>btn&&btn.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(txt());btn.textContent='Copiado'}catch(e){btn.textContent='No se pudo copiar'}setTimeout(()=>btn.textContent='Copiar solicitud',1800)});

/* formulario de contacto */
const NEEDS={
  iperc:['Empresa, sector, proyecto u operación','Necesidad o brecha principal','Herramienta o proceso HSE a revisar','Alcance requerido según Modelo PREVENTI','Plazo esperado y modalidad del servicio','Datos del responsable de contacto'],
  inocuidad:['Empresa, contacto, proyecto y tipo de alimentación','Instalaciones, ubicaciones, turnos y raciones por día','Menús, procesos, transporte y puntos de entrega','Necesidad: diagnóstico, documentación, capacitación o seguimiento','Requisitos del cliente, observaciones y plazo','Documentación existente y disponibilidad para visita técnica'],
  topografia:['Instrumento y accesorios: estación total, GNSS RTK o nivel','Ubicación, altitud y condiciones del área','Actividad, distancias y precisión o tolerancias','Fecha de inicio, duración y jornada estimada','Sistema de coordenadas, datum y referencia vertical','Modalidad: sin personal o con brigada','Requisitos de ingreso, documentación y transporte'],
  otro:['Servicio de interés','Proyecto y ubicación','Alcance y fecha prevista','Datos de contacto']
};
const form=$('#cform');
if(form){
  const svc=$('#servicio'), list=$('#needs');
  const paint=()=>{const k=svc.value||'otro';list.innerHTML='';(NEEDS[k]||NEEDS.otro).forEach(t=>{const li=document.createElement('li');li.textContent=t;list.append(li)})};
  const pre=(location.hash||'').slice(1)||store.get('pv-svc');
  if(pre&&NEEDS[pre])svc.value=pre;
  svc.addEventListener('change',()=>{paint();store.set('pv-svc',svc.value)});paint();
  const kit=store.get('pv-kit');if(kit&&$('#alcance')&&!$('#alcance').value&&svc.value==='topografia')$('#alcance').value=kit;
  const fin=$('#tdr');fin&&fin.addEventListener('change',()=>{$('#tdrname').textContent=fin.files[0]?fin.files[0].name+' (adjúntalo al enviar por correo)':'Adjuntar TDR (opcional)'});
  let last='';
  form.addEventListener('submit',e=>{
    e.preventDefault();
    if($('#website').value)return;
    let ok=true;
    $$('[required]',form).forEach(el=>{const f=el.closest('.field')||el.closest('.check');const bad=el.type==='checkbox'?!el.checked:!el.value.trim()||(el.type==='email'&&!/^\S+@\S+\.\S+$/.test(el.value));f&&f.classList.toggle('bad',bad);if(bad&&ok){el.focus();ok=false}});
    if(!ok)return;
    const v=id=>($('#'+id)?.value||'').trim();
    const sv=svc.options[svc.selectedIndex].text;
    last=`Solicitud de cotización – PREVENTI PERÚ\n\nNombre: ${v('nombre')}\nEmpresa: ${v('empresa')}\nCargo: ${v('cargo')}\nTeléfono: ${v('telefono')}\nCorreo: ${v('correo')}\nServicio: ${sv}\nProyecto / ubicación: ${v('proyecto')}\nFecha prevista: ${v('fecha')}\nDuración: ${v('duracion')}\n\nAlcance:\n${v('alcance')}`+(fin&&fin.files[0]?`\n\nTDR: ${fin.files[0].name} (se adjunta por correo)`:'');
    $('#okmsg').textContent=last;
    $('#okwa').href=waLink(last);
    $('#okmail').href=mailLink(`Solicitud de cotización – ${sv}`,last);
    form.hidden=true;$('#ok').classList.add('show');$('#ok').scrollIntoView({behavior:reduce?'auto':'smooth',block:'center'});
  });
  $$('[required]',form).forEach(el=>el.addEventListener('input',()=>{const f=el.closest('.field')||el.closest('.check');f&&f.classList.remove('bad')}));
  copyBtn($('#okcopy'),()=>last);
  $('#okedit')&&$('#okedit').addEventListener('click',()=>{form.hidden=false;$('#ok').classList.remove('show')});
}

/* armador de conjunto topográfico */
const bld=$('#builder');
if(bld){
  const sum=$('#sum'), wa=$('#bwa'), go=$('#bgo');
  const read=()=>{
    const pick=n=>$$(`input[name=${n}]:checked`,bld).map(i=>i.value);
    const rows=[['Instrumentos',pick('eq').join(', ')],['Accesorios',pick('acc').join(', ')],['Periodo',pick('per').join('')],['Modalidad',pick('mod').join('')],['Ubicación',($('#bloc').value||'').trim()],['Inicio',$('#bini').value]];
    sum.innerHTML='';
    const filled=rows.filter(r=>r[1]);
    if(!filled.length){const p=document.createElement('p');p.className='empty';p.textContent='Selecciona instrumentos y condiciones para armar tu solicitud.';sum.append(p)}
    else{const ul=document.createElement('ul');filled.forEach(([k,v])=>{const li=document.createElement('li');const a=document.createElement('span'),b=document.createElement('span');a.textContent=k;b.textContent=v;li.append(a,b);ul.append(li)});sum.append(ul)}
    const txt='Hola PREVENTI PERÚ, solicito cotización de equipos topográficos:\n'+filled.map(([k,v])=>`• ${k}: ${v}`).join('\n');
    wa.href=waLink(txt);store.set('pv-kit',filled.map(([k,v])=>`${k}: ${v}`).join('\n'));
    wa.toggleAttribute('aria-disabled',!filled.length);
  };
  bld.addEventListener('input',read);bld.addEventListener('change',read);read();
  go&&go.addEventListener('click',()=>store.set('pv-svc','topografia'));
}

/* libro de reclamaciones */
const lr=$('#lrform');
if(lr){
  let txt='';
  lr.addEventListener('submit',e=>{
    e.preventDefault();let ok=true;
    $$('[required]',lr).forEach(el=>{const f=el.closest('.field')||el.closest('.check');const bad=el.type==='checkbox'?!el.checked:!el.value.trim();f&&f.classList.toggle('bad',bad);if(bad&&ok){el.focus();ok=false}});
    if(!ok)return;
    const fd=new FormData(lr);txt='HOJA DE RECLAMACIÓN – PREVENTI PERÚ\nFecha: '+new Date().toLocaleDateString('es-PE')+'\n\n';
    for(const [k,v] of fd.entries()){if(k!=='website'&&k!=='acepto'&&v)txt+=`${k}: ${v}\n`}
    $('#lrmsg').textContent=txt;$('#lrmail').href=mailLink('Libro de Reclamaciones – '+(fd.get('Tipo')||''),txt);
    lr.hidden=true;$('#lrok').classList.add('show');
  });
  copyBtn($('#lrcopy'),()=>txt);
}

$$('.yr').forEach(y=>y.textContent=new Date().getFullYear());
}
