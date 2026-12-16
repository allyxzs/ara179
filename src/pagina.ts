// pagina.ts — UI vinho/preto com neon laranja. Herói: tábua de corte com
// a receita; interação: escalar por porções, conversor e técnicas.

export function paginaHtml(): string {
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARA 179 · Cozinha Essencial</title>
<style>
  *{box-sizing:border-box}
  body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;color:#ffe9dc;
    background:radial-gradient(900px 520px at 88% -10%,rgba(255,122,26,.22),transparent 60%),
               radial-gradient(720px 520px at -10% 112%,rgba(150,30,60,.28),transparent 60%),
               linear-gradient(160deg,#241016,#140a0e 72%);min-height:100vh}
  .wrap{max-width:1180px;margin:0 auto;padding:28px 20px 48px}
  header{display:flex;flex-wrap:wrap;gap:16px;align-items:center;justify-content:space-between}
  h1{font-size:34px;margin:0;letter-spacing:-.5px}
  h1 .n{color:#ff7a1a;text-shadow:0 0 22px rgba(255,122,26,.55)}
  .sub{color:#c99a8a;margin-top:4px}
  nav{display:flex;gap:8px;flex-wrap:wrap}
  .pill{border:1px solid rgba(255,122,26,.4);background:rgba(255,255,255,.04);color:#ffe9dc;
    padding:8px 16px;border-radius:999px;cursor:pointer;font-size:14px;backdrop-filter:blur(8px)}
  .pill.ativa{background:linear-gradient(135deg,#ff7a1a,#e83e1a);color:#fff4e8;font-weight:700;border-color:transparent}
  .grade{display:grid;grid-template-columns:1.1fr .9fr;gap:18px;margin-top:22px}
  @media(max-width:900px){.grade{grid-template-columns:1fr}}
  .vidro{background:rgba(255,255,255,.045);border:1px solid rgba(255,180,140,.16);border-radius:22px;
    padding:20px;backdrop-filter:blur(14px);box-shadow:0 18px 50px rgba(0,0,0,.5)}
  .tabua{border-radius:26px;padding:26px;color:#2b1608;position:relative;
    background:repeating-linear-gradient(92deg,#c98d54 0 46px,#bd8149 46px 92px,#d29a5f 92px 138px);
    box-shadow:inset 0 0 0 6px rgba(90,50,20,.35),0 24px 60px rgba(0,0,0,.55)}
  .tabua:before{content:"";position:absolute;top:18px;right:22px;width:26px;height:26px;border-radius:50%;
    background:#140a0e;box-shadow:inset 0 0 0 5px rgba(90,50,20,.6)}
  .ficha{background:rgba(255,248,238,.94);border-radius:18px;padding:22px;box-shadow:0 10px 30px rgba(60,30,5,.35)}
  .ficha h2{margin:0 0 4px;font-size:26px}
  .ficha .meta{color:#8a5a33;font-size:14px;margin-bottom:12px}
  .ing{display:flex;justify-content:space-between;gap:12px;padding:7px 0;border-bottom:1px dashed rgba(138,90,51,.35)}
  .ing:last-child{border-bottom:none}
  .ing b{color:#c24e0a;white-space:nowrap}
  .porcoes{display:flex;align-items:center;gap:14px;margin:14px 0}
  .porcoes button{width:44px;height:44px;border-radius:50%;border:none;cursor:pointer;font-size:22px;font-weight:800;
    background:linear-gradient(135deg,#ff7a1a,#e83e1a);color:#fff}
  .porcoes .qtd{font-size:44px;font-weight:800;color:#ff7a1a;text-shadow:0 0 16px rgba(255,122,26,.45);min-width:70px;text-align:center}
  select,input{background:rgba(0,0,0,.35);color:#ffe9dc;border:1px solid rgba(255,122,26,.4);
    border-radius:12px;padding:10px 12px;font-size:15px}
  button.acao{background:linear-gradient(135deg,#ff7a1a,#e83e1a);color:#fff4e8;font-weight:700;cursor:pointer;
    border:none;border-radius:12px;padding:11px 18px;font-size:15px}
  h2{margin:0 0 12px;font-size:20px}
  ol{margin:10px 0;padding-left:22px;line-height:1.6}
  .resultado{font-size:26px;font-weight:800;color:#ffb020;margin-top:14px}
  .exp{color:#c99a8a;font-size:14px;margin-top:4px}
  .tec{border:1px solid rgba(255,180,140,.18);border-radius:16px;padding:14px 16px;margin-bottom:12px;background:rgba(255,255,255,.03)}
  .tec summary{cursor:pointer;font-weight:700;font-size:17px}
  .alerta{border:1px solid rgba(255,122,26,.5);background:rgba(255,122,26,.10);border-radius:16px;padding:14px 16px;margin-top:18px;line-height:1.5}
  footer{color:#9a7263;font-size:13px;margin-top:26px;text-align:center}
  .linha{display:flex;gap:10px;flex-wrap:wrap;align-items:center}
</style>
</head>
<body>
<div class="wrap">
  <header>
    <div>
      <h1><span class="n">ARA 179</span> · Cozinha Essencial</h1>
      <div class="sub">Técnicas, cortes e receitas base — na tábua, sem sair da sua máquina.</div>
    </div>
    <nav>
      <button class="pill ativa" data-aba="receita">Receita na tábua</button>
      <button class="pill" data-aba="conversor">Conversor</button>
      <button class="pill" data-aba="tecnicas">Técnicas</button>
    </nav>
  </header>

  <section id="aba-receita">
    <div class="grade">
      <div class="tabua">
        <div class="ficha">
          <h2 id="nomeReceita">…</h2>
          <div class="meta" id="metaReceita"></div>
          <div id="ingredientes"></div>
        </div>
      </div>
      <div>
        <div class="vidro">
          <h2>Escalar por porções</h2>
          <div class="linha">
            <select id="receita"></select>
          </div>
          <div class="porcoes">
            <button id="menos" aria-label="menos porções">−</button>
            <div class="qtd" id="qtdPorcoes">–</div>
            <button id="mais" aria-label="mais porções">+</button>
            <span style="color:#c99a8a">porções</span>
          </div>
          <p class="exp" id="avisoEscala"></p>
        </div>
        <div class="vidro" style="margin-top:18px">
          <h2>Modo de preparo</h2>
          <ol id="passos"></ol>
        </div>
      </div>
    </div>
  </section>

  <section id="aba-conversor" hidden>
    <div class="vidro" style="margin-top:22px">
      <h2>Conversor de medidas</h2>
      <div class="linha">
        <input id="convQtd" type="number" value="2.5" step="0.25" min="0" style="width:110px">
        <select id="convDe"></select>
        <span>de</span>
        <select id="convIng"></select>
        <span>para</span>
        <select id="convPara"></select>
        <button class="acao" id="btnConverter">Converter</button>
      </div>
      <div class="resultado" id="convResultado"></div>
      <div class="exp" id="convExp"></div>
    </div>
  </section>

  <section id="aba-tecnicas" hidden>
    <div style="margin-top:22px" id="listaTecnicas"></div>
  </section>

  <div class="alerta"><strong>Segurança alimentar básica:</strong> lave mãos e utensílios, separe alimentos crus dos cozidos, cozinhe carnes e ovos até o ponto seguro, não deixe comida pronta mais de 2 horas fora da geladeira e respeite a validade dos ingredientes. Em caso de alergia ou restrição médica, siga a orientação do seu profissional de saúde.</div>
  <footer>ARA 179 roda só em 127.0.0.1:1790 · sem rede externa · sem telemetria</footer>
</div>
<script>
let receitas=[], porcoes=4, receitaAtual=null;
const rotulo={g:"g",kg:"kg",ml:"ml",xicara:"xícara(s)",copo:"copo(s)",litro:"litro(s)",
  colher_sopa:"colher(es) de sopa",colher_cha:"colher(es) de chá",unidade:"unidade(s)",dente:"dente(s)",pitada:"pitada(s)"};
function fmt(q){const f={"0.25":"¼","0.5":"½","0.75":"¾"};const i=Math.floor(q);const r=Math.round((q-i)*100)/100;
  return f[String(r)]?((i>0?i+" ":"")+f[String(r)]):String(q).replace(".",",");}
async function escalar(){
  const r=await fetch("/api/escalar",{method:"POST",headers:{"content-type":"application/json"},
    body:JSON.stringify({receita:receitaAtual,porcoes:porcoes})});
  const e=await r.json();
  document.getElementById("nomeReceita").textContent=e.nome;
  document.getElementById("metaReceita").textContent=e.porcoes+" porções · "+e.tempoMin+" min · fator "+String(e.fator).replace(".",",")+"×";
  document.getElementById("qtdPorcoes").textContent=e.porcoes;
  document.getElementById("ingredientes").innerHTML=e.ingredientes.map(i=>
    '<div class="ing"><span>'+i.nome+(i.observacao?' <small>('+i.observacao+')</small>':'')+'</span>'+
    '<b>'+fmt(i.quantidade)+' '+(rotulo[i.unidade]||i.unidade)+'</b></div>').join("");
  document.getElementById("passos").innerHTML=e.passos.map(p=>"<li>"+p+"</li>").join("");
  document.getElementById("avisoEscala").textContent=e.aviso;
}
async function carregar(){
  const r=await fetch("/api/demo"); const d=await r.json();
  receitas=d.receitas;
  const sel=document.getElementById("receita");
  sel.innerHTML=receitas.map(x=>'<option value="'+x.id+'">'+x.nome+'</option>').join("");
  receitaAtual="bolo-de-cenoura"; sel.value=receitaAtual; porcoes=24;
  sel.onchange=()=>{receitaAtual=sel.value;
    porcoes=receitas.find(x=>x.id===receitaAtual).porcoes; escalar();};
  document.getElementById("menos").onclick=()=>{porcoes=Math.max(1,porcoes-1);escalar();};
  document.getElementById("mais").onclick=()=>{porcoes=Math.min(500,porcoes+1);escalar();};
  const unidades=Object.keys(rotulo).filter(u=>!["unidade","dente","pitada"].includes(u));
  for(const id of ["convDe","convPara"]){
    document.getElementById(id).innerHTML=unidades.map(u=>'<option value="'+u+'">'+rotulo[u]+'</option>').join("");
  }
  document.getElementById("convDe").value="xicara";
  document.getElementById("convPara").value="g";
  document.getElementById("convIng").innerHTML='<option value="">(sem ingrediente)</option>'+
    d.ingredientesConversor.map(i=>'<option value="'+i+'">'+i+'</option>').join("");
  document.getElementById("convIng").value="farinha de trigo";
  document.getElementById("listaTecnicas").innerHTML=d.tecnicas.map(t=>
    '<details class="tec"><summary>'+t.nome+'</summary><p style="color:#c99a8a">'+t.resumo+'</p>'+
    '<ol>'+t.passos.map(p=>"<li>"+p+"</li>").join("")+'</ol>'+
    '<p><strong>Erro comum:</strong> '+t.erroComum+'</p></details>').join("");
  escalar(); converter();
}
async function converter(){
  const corpo={quantidade:Number(document.getElementById("convQtd").value),
    de:document.getElementById("convDe").value,para:document.getElementById("convPara").value,
    ingrediente:document.getElementById("convIng").value||undefined};
  const r=await fetch("/api/converter",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(corpo)});
  const c=await r.json();
  document.getElementById("convResultado").textContent=c.erro?("Erro: "+c.erro):
    fmt(c.quantidade)+" "+(rotulo[c.de]||c.de)+(c.ingrediente?" de "+c.ingrediente:"")+" = "+fmt(c.resultado)+" "+(rotulo[c.para]||c.para);
  document.getElementById("convExp").textContent=c.explicacao||"";
}
document.getElementById("btnConverter").onclick=converter;
document.querySelectorAll(".pill").forEach(p=>p.onclick=()=>{
  document.querySelectorAll(".pill").forEach(x=>x.classList.remove("ativa"));
  p.classList.add("ativa");
  for(const aba of ["receita","conversor","tecnicas"]){
    document.getElementById("aba-"+aba).hidden=p.dataset.aba!==aba;
  }
});
carregar();
</script>
</body>
</html>
`;
}
