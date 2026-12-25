function carrinho(){try{return JSON.parse(localStorage.bruma_cart||'[]')}catch(e){return[]}}
function guardar(c){localStorage.bruma_cart=JSON.stringify(c);contar();}
function contar(){let n=carrinho().reduce((a,i)=>a+i.q,0);document.querySelectorAll('#encCount').forEach(e=>{e.textContent=n>0?' ('+n+')':'';});let l=document.getElementById('loginBtn');if(l&&logado())l.textContent='Conta';}
function adicionar(id,tam,q){let c=carrinho();let i=c.find(x=>x.id===id&&(x.tam||'')===(tam||''));if(i)i.q+=(q||1);else c.push({id:id,q:q||1,tam:tam||''});guardar(c);aviso('Adicionado à encomenda.');}
function aviso(t){let a=document.getElementById('aviso');if(!a)return;a.textContent=t;a.classList.add('show');clearTimeout(a._t);a._t=setTimeout(()=>a.classList.remove('show'),2600);}
function cardHTML(p){return '<article class="card rv"><a class="cardimg" href="produto.html?id='+p.id+'"><img src="'+IMG[p.img]+'" alt="'+p.nome+'" loading="lazy"></a><div class="cardinfo"><div class="cat mono">'+p.cat+'</div><h3>'+p.nome+'</h3><p>'+p.desc+'</p><div class="cardrow"><span class="price">'+fmt(p.preco)+'</span><a class="btn small" href="produto.html?id='+p.id+'">Ver e encomendar</a></div></div></article>';}
document.addEventListener('DOMContentLoaded',function(){
 contar();
 let hdr=document.getElementById('hdr');addEventListener('scroll',()=>{hdr.classList.toggle('solid',scrollY>40);let max=document.documentElement.scrollHeight-innerHeight;let pr=document.getElementById('progresso');if(pr)pr.style.width=(max>0?scrollY/max*100:0)+'%';},{passive:true});
 let pr=document.createElement('div');pr.id='progresso';document.body.appendChild(pr);
 let io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{threshold:.1});
 window.observar=function(){document.querySelectorAll('.rv:not(.in)').forEach(e=>io.observe(e));};observar();
 // menu montanha
 let b=document.getElementById('burger'),m=document.getElementById('menu');
 if(b&&m){let fechar=()=>{m.classList.remove('open');b.setAttribute('aria-expanded','false')};b.onclick=()=>{m.classList.add('open');b.setAttribute('aria-expanded','true')};m.querySelector('.fechar').onclick=fechar;m.querySelectorAll('a').forEach(a=>a.onclick=fechar);addEventListener('keydown',e=>{if(e.key==='Escape')fechar()});}
 document.querySelectorAll('[data-g]').forEach(x=>x.onclick=()=>{document.querySelectorAll('[data-g]').forEach(y=>y.classList.remove('on'));x.classList.add('on');if(x.dataset.g==='Homem')aviso('Coleção mulher em destaque.');});
 // hero video por orientação
 let hv=document.getElementById('heroVideo'),hp=document.getElementById('heroPoster');
 if(hv&&hp){let portrait=matchMedia('(max-width:767px), (orientation:portrait) and (max-width:1023px)').matches;hp.src=portrait?IMG.posterP:IMG.posterL;let s=document.createElement('script');s.src=(portrait?'media-p.js':'media-l.js')+'?v=bruma2';let remoto=portrait?'https://ski.sease.it/pov/video/sease-fw26-womens-mountain-kit-film-portrait-2.mp4':'https://ski.sease.it/pov/video/sease-fw26-womens-mountain-kit-film-landscape-2.mp4';s.onload=()=>{hv.poster=hp.src;hv.src=(portrait?window.HERO_P:window.HERO_L)||remoto;hv.play().catch(()=>{});};s.onerror=()=>{hv.poster=hp.src;hv.src=remoto;hv.play().catch(()=>{});};document.body.appendChild(s);}
 let fp=document.getElementById('filmPoster');if(fp)fp.src=matchMedia('(max-width:767px)').matches?IMG.posterP:IMG.posterL;
 // neve
 let snow=document.getElementById('snow');if(snow){for(let i=0;i<42;i++){let f=document.createElement('i');let sz=2+Math.random()*3;f.style.width=f.style.height=sz+'px';f.style.left=Math.random()*100+'%';f.style.animationDuration=(7+Math.random()*8)+'s';f.style.animationDelay=(-Math.random()*10)+'s';snow.appendChild(f);}}
 // pergunta
 let ask=document.getElementById('askForm');
 if(ask){let go=q=>{if(!logado()){localStorage.bruma_pergunta=q;pedirLogin('chat.html');}else location.href='chat.html';};
 ask.onsubmit=e=>{e.preventDefault();let q=document.getElementById('askInput').value.trim();if(q)go(q);};
 document.querySelectorAll('.chip[data-q]').forEach(c=>c.onclick=()=>go(c.dataset.q));}
 // coleção rail + filtros
 let rail=document.getElementById('rail2')||document.getElementById('rail'),filters=document.getElementById('filters');let looksRail=document.getElementById('rail');if(looksRail&&looksRail!==rail){looksRail.innerHTML=PRODUTOS.slice(0,8).map(cardHTML).join('');}
 if(rail&&filters){let cats=['Tudo','Casacos','Calças','Camadas','Acessórios','Esquis'];
  filters.innerHTML=cats.map((c,i)=>'<button class="chip'+(i===0?' on':'')+'" data-cat="'+c+'">'+c+'</button>').join('');
  let render=cat=>{rail.innerHTML=PRODUTOS.filter(p=>cat==='Tudo'||p.cat===cat).map(cardHTML).join('');observar();};
  render('Tudo');
  filters.onclick=e=>{let btn=e.target.closest('[data-cat]');if(!btn)return;filters.querySelectorAll('.chip').forEach(x=>x.classList.remove('on'));btn.classList.add('on');render(btn.dataset.cat);};
  let pausa=false;rail.addEventListener('touchstart',()=>pausa=true,{passive:true});rail.addEventListener('touchend',()=>setTimeout(()=>pausa=false,2600),{passive:true});
  rail.addEventListener('mouseenter',()=>pausa=true);rail.addEventListener('mouseleave',()=>pausa=false);
  setInterval(()=>{if(pausa||document.hidden)return;if(rail.scrollLeft+rail.clientWidth>=rail.scrollWidth-8)rail.scrollTo({left:0,behavior:'smooth'});else rail.scrollBy({left:Math.min(320,rail.clientWidth*.52),behavior:'smooth'});},3600);}
 document.querySelectorAll('[data-rail]').forEach(b=>b.onclick=()=>{let r=document.getElementById(b.dataset.rail);if(r)r.scrollBy({left:+b.dataset.dir*Math.min(340,r.clientWidth*.55),behavior:'smooth'});});
 // hero pergunta rotativa (exemplos do original)
 let hq=document.getElementById('heroQ');
 if(hq){let qs=['O que vestir num dia de neve funda em <i>Verbier</i>?','Monta um look para neve de <i>primavera</i>','Que casaco é quente o suficiente para <i>−15°</i>?','O que levo para uma semana de ski em <i>Verbier</i>?','Como visto o <i>Akuna Pant</i> para o après em <i>St. Moritz</i>?','Que tamanho uso no <i>Armor Jacket 2.0</i>?'];let qi=0;setInterval(()=>{hq.classList.add('fade');setTimeout(()=>{qi=(qi+1)%qs.length;hq.innerHTML=qs[qi];hq.classList.remove('fade');},460);},4200);hq.onclick=()=>{localStorage.bruma_pergunta=hq.textContent;if(!logado())pedirLogin('chat.html');else location.href='chat.html';};}
 let mute=document.getElementById('muteBtn');if(mute)mute.onclick=()=>{let v=document.getElementById('heroVideo');if(v){v.muted=!v.muted;mute.textContent=v.muted?'Som':'Silenciar';}};
 // looks
 let lg=document.getElementById('looksGrid');
 if(lg){let looks=[{t:'Neve funda',d:'Casaco isolante, salopete e óculos para o dia mais frio da época.',ids:[2,5,12]},{t:'Pista e almoço',d:'Camada de caxemira, calças técnicas e gorro para esquiar e ficar.',ids:[8,6,14]},{t:'Fora de pista',d:'Shell, calças de ski e esquis largos para neve virgem.',ids:[1,7,15]}];
  lg.innerHTML=looks.map((l,i)=>{let total=l.ids.reduce((a,id)=>a+PRODUTOS.find(p=>p.id===id).preco,0);
  return '<article class="look rv"><div class="mono" style="color:#c9a86a">Look 0'+(i+1)+'</div><h3 style="margin-top:10px">'+l.t+'</h3><p>'+l.d+'</p><div class="imgs">'+l.ids.map(id=>{let p=PRODUTOS.find(x=>x.id===id);return '<div><img src="'+IMG[p.img]+'" alt="'+p.nome+'" loading="lazy"></div>'}).join('')+'</div><div class="cardrow"><span class="price">'+fmt(total)+'</span><button class="btn small" data-look="'+l.ids.join(',')+'">Adicionar look</button></div></article>'}).join('');
  lg.onclick=e=>{let btn=e.target.closest('[data-look]');if(!btn)return;btn.dataset.look.split(',').forEach(id=>adicionar(+id,'M',1));aviso('Look adicionado à encomenda.');};observar();}
 // passaporte
 let mounts=document.getElementById('mountains');
 if(mounts){let nomes=['Verbier','Cortina d’Ampezzo','Zermatt','Niseko','Megève','St. Moritz','Chamonix','Val Gardena'];
  mounts.innerHTML=nomes.map(n=>'<button type="button" data-m="'+n+'">'+n+'</button>').join('');
  let msg=document.getElementById('passMsg');let atual=localStorage.bruma_montanha;
  let marcar=()=>{mounts.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x.dataset.m===atual));if(atual)msg.textContent='Otimizado para '+atual+'.';};
  mounts.onclick=e=>{let btn=e.target.closest('[data-m]');if(!btn)return;atual=btn.dataset.m;localStorage.bruma_montanha=atual;marcar();aviso('Montanha guardada: '+atual);};marcar();}
 // loja + procura
 let grid=document.getElementById('grid'),search=document.getElementById('search');
 if(grid){let render=q=>{let list=PRODUTOS.filter(p=>!q||(p.nome+' '+p.cat+' '+p.desc).toLowerCase().includes(q.toLowerCase()));grid.innerHTML=list.map(cardHTML).join('');document.getElementById('semRes').style.display=list.length?'none':'block';observar();};
  render('');if(search)search.oninput=()=>render(search.value.trim());}
});

document.addEventListener('DOMContentLoaded',function(){
 // produto
 let pImg=document.getElementById('pImg');
 if(pImg){let id=+new URLSearchParams(location.search).get('id');let p=PRODUTOS.find(x=>x.id===id)||PRODUTOS[0];
  document.title=p.nome+' · BRUMA';pImg.src=IMG[p.img];pImg.alt=p.nome;
  document.getElementById('pCat').textContent=p.cat;document.getElementById('pNome').textContent=p.nome;
  document.getElementById('pDesc').textContent=p.desc;document.getElementById('pPreco').textContent=fmt(p.preco);
  document.getElementById('pMat').textContent=p.desc.split(' em ').slice(1).join(' em ').replace(/\.$/,'')||'Tecido técnico';
  let tam='M',q=1;let sizes=document.getElementById('sizes');
  sizes.innerHTML=['XS','S','M','L','XL'].map(s=>'<button type="button" data-s="'+s+'"'+(s==='M'?' class="on"':'')+'>'+s+'</button>').join('');
  sizes.onclick=e=>{let b=e.target.closest('[data-s]');if(!b)return;tam=b.dataset.s;sizes.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));};
  let qv=document.getElementById('qVal');
  document.getElementById('qMais').onclick=()=>{q=Math.min(9,q+1);qv.textContent=q;};
  document.getElementById('qMenos').onclick=()=>{q=Math.max(1,q-1);qv.textContent=q;};
  document.getElementById('addBtn').onclick=()=>adicionar(p.id,tam,q);
  document.getElementById('rel').innerHTML=PRODUTOS.filter(x=>x.id!==p.id).slice(0,8).map(cardHTML).join('');observar();}
 // conta
 let auth=document.getElementById('authForm');
 if(auth){let msg=document.getElementById('authMsg'),estado=document.getElementById('estado'),acoes=document.getElementById('acoes'),hist=document.getElementById('hist');
  let mostrar=async()=>{if(!logado())return;document.getElementById('titulo').textContent='A minha conta';estado.textContent='Sessão iniciada como '+(localStorage.bruma_email||'');auth.style.display='none';acoes.style.display='flex';
   try{let rows=await api('/rest/v1/site_orders?site=eq.bruma&email=eq.'+encodeURIComponent(localStorage.bruma_email||'')+'&order=created_at.desc','GET',null,localStorage.bruma_token);
   hist.innerHTML='<h2 style="font-size:26px;margin-bottom:8px">Histórico</h2>'+((rows||[]).map(r=>'<div class="line"><span>'+r.order_number+'</span><b>'+fmt(r.total)+' · '+r.status+'</b></div>').join('')||'<p>Sem encomendas ainda.</p>');}catch(e){}};
  mostrar();
  document.getElementById('sair').onclick=()=>{localStorage.removeItem('bruma_token');localStorage.removeItem('bruma_email');location.href='index.html';};
  auth.onsubmit=async e=>{e.preventDefault();let modo=e.submitter&&e.submitter.dataset.modo;let fd=new FormData(auth);
   let email=fd.get('email').toString().trim(),senha=fd.get('senha').toString();
   msg.textContent=modo==='criar'?'A criar conta…':'A entrar…';
   try{let r;
    if(modo==='criar'){r=await api('/auth/v1/signup','POST',{email:email,password:senha,data:{nome:fd.get('nome').toString()}});
     if(!r||!r.access_token){msg.textContent='Conta criada. Confirma o e-mail e depois entra.';return;}}
    else r=await api('/auth/v1/token?grant_type=password','POST',{email:email,password:senha});
    localStorage.bruma_token=r.access_token;localStorage.bruma_email=email;
    let next=new URLSearchParams(location.search).get('next');location.href=next||'conta.html';
   }catch(err){msg.textContent='Não foi possível: '+err.message;}};}
 // encomenda
 let encForm=document.getElementById('encForm');
 if(encForm){let itens=document.getElementById('itens'),totalEl=document.getElementById('total');
  let render=()=>{let c=carrinho();let total=0;
   itens.innerHTML=c.length?c.map((i,idx)=>{let p=PRODUTOS.find(x=>x.id===i.id);if(!p)return '';total+=p.preco*i.q;
    return '<div class="line"><span><b>'+p.nome+'</b><br><small style="color:rgba(255,255,255,.55)">Tamanho '+(i.tam||'M')+' · '+fmt(p.preco)+'</small></span><span style="display:flex;gap:10px;align-items:center"><button type="button" class="chip" data-menos="'+idx+'">−</button><b>'+i.q+'</b><button type="button" class="chip" data-mais="'+idx+'">+</button><button type="button" class="chip" data-rem="'+idx+'">Remover</button></span></div>'}).join(''):'<p style="margin:20px 0">A encomenda está vazia. <a href="index.html#loja" style="text-decoration:underline">Ver a coleção</a></p>';
   totalEl.textContent=fmt(total);return total;};
  let total=render();
  itens.onclick=e=>{let c=carrinho();let mais=e.target.closest('[data-mais]'),menos=e.target.closest('[data-menos]'),rem=e.target.closest('[data-rem]');
   if(mais)c[+mais.dataset.mais].q++;else if(menos){c[+menos.dataset.menos].q--;if(c[+menos.dataset.menos].q<1)c.splice(+menos.dataset.menos,1);}else if(rem)c.splice(+rem.dataset.rem,1);else return;
   guardar(c);total=render();};
  encForm.onsubmit=async e=>{e.preventDefault();let msg=document.getElementById('msg');let c=carrinho();
   if(!c.length){msg.textContent='Adiciona uma peça primeiro.';return;}
   if(!logado()){pedirLogin('encomenda.html');return;}
   let fd=new FormData(encForm);msg.textContent='A registar encomenda…';
   let items=c.map(i=>{let p=PRODUTOS.find(x=>x.id===i.id);return {id:p.id,nome:p.nome,tamanho:i.tam||'M',q:i.q,preco:p.preco};});
   try{let n=await saveOrder(items,fd.get('nome').toString(),fd.get('telefone').toString(),fd.get('email').toString()||localStorage.bruma_email||'',total,fd.get('pagamento').toString(),fd.get('notas').toString(),fd.get('morada').toString());
    guardar([]);total=render();encForm.reset();msg.textContent='Encomenda '+n+' registada. Pagamento pendente — confirma com o teu PIN quando te contactarmos.';
   }catch(err){msg.textContent='Não foi possível: '+err.message;}};}
 // admin
 let painel=document.getElementById('painel');
 if(painel){(async()=>{let estado=document.getElementById('estado');
   if(localStorage.bruma_email!=='rafaelcosta.884@outlook.com'){estado.textContent='Acesso reservado ao admin.';return;}
   try{let o=await api('/rest/v1/site_orders?site=eq.bruma&order=created_at.desc&limit=50','GET',null,localStorage.bruma_token);
    let chat=await api('/rest/v1/site_chat_messages?site=eq.bruma&order=created_at.desc&limit=50','GET',null,localStorage.bruma_token).catch(()=>[]);
    estado.textContent='Encomendas: '+(o||[]).length+' · Mensagens: '+(chat||[]).length;
    painel.innerHTML='<h2 style="font-size:28px;margin:26px 0 8px">Encomendas</h2>'+((o||[]).map(r=>'<div class="line"><span><b>'+r.order_number+'</b><br><small>'+r.customer_name+' · '+r.phone+'</small></span><span style="display:flex;gap:10px;align-items:center"><b>'+fmt(r.total)+'</b><select class="stSel" data-ord="'+r.order_number+'">'+['pendente','confirmada','enviada','entregue','cancelada'].map(s=>'<option'+(s===r.status?' selected':'')+'>'+s+'</option>').join('')+'</select></span></div>').join('')||'<p>Sem encomendas.</p>')
    +'<h2 style="font-size:28px;margin:34px 0 8px">Chat</h2>'+((chat||[]).map(r=>'<div class="line"><span>'+String(r.message).replace(/</g,'&lt;')+'</span><small>'+r.sender+'</small></div>').join('')||'<p>Sem mensagens.</p>');
    painel.querySelectorAll('.stSel').forEach(sel=>sel.onchange=async()=>{sel.disabled=true;try{await api('/rest/v1/site_orders?site=eq.bruma&order_number=eq.'+encodeURIComponent(sel.dataset.ord),'PATCH',{status:sel.value},localStorage.bruma_token);estado.textContent='Encomenda '+sel.dataset.ord+': '+sel.value;}catch(err){estado.textContent='Erro: '+err.message;}finally{sel.disabled=false;}});
   }catch(err){estado.textContent='Erro: '+err.message;}})();}
});
