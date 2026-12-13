// Centro de comando DEEC — escolhas e consequências locais
const $ = id => document.getElementById(id);
const ranges = ["a","h","s","b"];
function updateAllocation(){
 const vals = ranges.map(k=>Number($(k+"Range").value));
 ranges.forEach((k,i)=>$(k+"Val").textContent=vals[i]);
 const total=vals.reduce((a,b)=>a+b,0); $("totalVal").textContent=total+" / 100";
 $("totalVal").style.color=total===100?"#d5b36d":"#ef8173";
 $("budgetMsg").textContent=total===100?"Orçamento equilibrado. O Conselho está desconfiado.":total<100?"Ainda há créditos sem destino. O Ministério da Cenoura está de olho.":"Você gastou dinheiro que não existe. A contabilidade relinchou.";
 $("applyBudget").disabled=total!==100;
}
ranges.forEach(k=>$(k+"Range").addEventListener("input",updateAllocation));
$("applyBudget").addEventListener("click",()=>{
 const [a,h,s,b]=ranges.map(k=>Number($(k+"Range").value));
 const stability=Math.max(5,Math.min(98,42+a*.35+s*.32-h*.22-b*.1));
 const support=Math.max(4,Math.min(96,18+h*.9-a*.25+s*.08));
 const revolt=Math.max(3,Math.min(99,92-h*.75-s*.42+a*.12));
 [["stability",stability],["support",support],["revolt",revolt]].forEach(([id,v])=>{$(id).textContent=Math.round(v)+"%";$(id+"Bar").style.width=v+"%";});
 $("budgetOutcome").textContent= a>60?"A agricultura equina recebeu recursos demais. A população começou a plantar cenouras em protesto.":h>40?"A infraestrutura humana melhorou. Um cavalo declarou que isso é 'populismo'.":s>35?"As patrulhas estão bem financiadas. A resistência mudou seus esconderijos para dentro de um moinho.":b>25?"O projeto Buzz recebeu verba. A Pixar enviou uma carta perguntando por quê.":"O orçamento foi aprovado. Ninguém está feliz, mas a planilha fechou.";
});
const crises=[
 {t:"A grande escassez de cenouras",p:"Os estoques estão no fim. Humanos exigem alimentos variados; os cavalos exigem que a cenoura seja declarada patrimônio nacional.",c:[["Racionar cenouras para todas as espécies",3,"A medida reduz o conflito, mas os cavalos mais radicais acusam o Conselho de fraqueza."],["Confiscar todas as hortas humanas",-4,"A população inicia protestos. A cenoura nunca esteve tão protegida — nem tão odiada."],["Importar alimentos e diversificar a agricultura",5,"A solução custa caro, mas evita uma crise maior. Um burro economista recebe uma medalha."]]},
 {t:"Greve dos limpadores de patas",p:"Os trabalhadores humanos interromperam os serviços. O Conselho ameaça substituir todos por máquinas, mas as máquinas também entraram em greve.",c:[["Negociar salários e descanso",5,"A negociação funciona. O sindicato dos cascos pede para participar."],["Declarar a greve ilegal",-5,"O serviço retorna por algumas horas. Depois, todos os cavalos aparecem com as patas sujas."],["Criar uma comissão de trabalho",2,"A comissão leva três semanas para decidir que precisa de outra comissão."]]},
 {t:"A fronteira dos ratos",p:"Relatórios indicam que uma rede de ratos está transportando mensagens clandestinas entre cidades.",c:[["Abrir um canal diplomático",4,"Os ratos aceitam conversar. Exigem queijo, imunidade e uma sala sem gatos."],["Fechar as fronteiras",-3,"O contrabando aumenta. O mapa agora tem mais túneis do que estradas."],["Investigar sem repressão",3,"A investigação encontra uma rota secreta e evita uma escalada militar."]]},
 {t:"O mistério do Buzz Lightyear",p:"Uma fábrica relata falta de componentes para montar o boneco. O Ministério suspeita de sabotagem, mas ninguém sabe por que isso é assunto de Estado.",c:[["Auditar a cadeia de fornecedores",5,"A auditoria identifica gargalos logísticos. O relatório recomenda parar de culpar os cavalos por tudo."],["Desviar toda a produção para cenouras",-4,"A fábrica fecha. O estoque de brinquedos vira um estoque de vegetais com capacete."],["Criar uma rota comercial alternativa",3,"A produção recomeça, com atraso e custo extra. Buzz finalmente poderá ir ao infinito — e além."]]}
];
let crisisIndex=0,trust=50,crisisDone=false;
function renderCrisis(){
 const c=crises[crisisIndex];$("crisisNumber").textContent=`CRISE 0${crisisIndex+1} / 04`;$("crisisTrack").textContent="CONFIANÇA DO CONSELHO: "+trust;$("crisisBar").style.width=((crisisIndex+1)/4*100)+"%";$("crisisTitle").textContent=c.t;$("crisisText").textContent=c.p;$("crisisFeedback").textContent="Selecione uma medida para avançar.";$("nextCrisis").disabled=true;$("nextCrisis").textContent=crisisIndex===3?"VER RESULTADO FINAL →":"PRÓXIMA CRISE →";$("choiceList").innerHTML="";
 c.c.forEach(([label,score,feedback])=>{const b=document.createElement("button");b.className="choice-btn";b.textContent=label;b.addEventListener("click",()=>{if(b.disabled)return;trust=Math.max(0,Math.min(100,trust+score));$("crisisTrack").textContent="CONFIANÇA DO CONSELHO: "+trust;document.querySelectorAll(".choice-btn").forEach(x=>x.disabled=true);b.classList.add("chosen");$("crisisFeedback").textContent=feedback;$("nextCrisis").disabled=false;});$("choiceList").appendChild(b);});
}
$("nextCrisis").addEventListener("click",()=>{if(crisisIndex<3){crisisIndex++;renderCrisis();}else{$("crisisTitle").textContent="Mandato encerrado";$("crisisText").textContent="A simulação chegou ao fim.";$("choiceList").innerHTML="";$("nextCrisis").disabled=true;$("finalVerdict").textContent=trust>=65?"RESULTADO: GOVERNANTE REFORMISTA — você manteve o continente unido. Os cavalos estão desconfiados.":trust>=40?"RESULTADO: POLÍTICO EQUILIBRISTA — ninguém gosta de você, mas todos ainda negociam.": "RESULTADO: GOLPE EM ANDAMENTO — seu cavalo de confiança acaba de assumir seu gabinete."; }});
$("resetCrisis").addEventListener("click",()=>{crisisIndex=0;trust=50;$("finalVerdict").textContent="";renderCrisis();});renderCrisis();
const regions={
 bruxelas:["BRUXELAS","Sede do Conselho Equino. Um memorando confirma que a primeira reunião terminou quando alguém perguntou quem tinha comido os documentos."],
 berlim:["BERLIM","Antigo centro industrial. Fábricas foram adaptadas para produzir ferraduras, carroças e fechaduras para celeiros."],
 paris:["PARIS","Ponto de encontro de artistas, humanos deslocados e pombos mensageiros. A resistência mantém aqui uma gráfica clandestina."],
 viena:["VIENA","A cidade abriga um mercado negro de aveia. Um relatório afirma que os ratos controlam os túneis sob a estação."],
 madrid:["MADRI","Uma das rotas de fuga mais movimentadas. Grupos de humanos atravessam a região com ajuda de burros dissidentes."]
};
const found=new Set();document.querySelectorAll("#intelMap button").forEach(btn=>btn.addEventListener("click",()=>{const [name,desc]=regions[btn.dataset.region];$("regionTitle").textContent=name;$("regionText").textContent=desc;btn.classList.add("visited");found.add(btn.dataset.region);$("regionStatus").textContent=(5-found.size)+" REGIÕES NÃO INVESTIGADAS";}));
const quiz=[
 ["Um humano pede acesso ao último saco de cenouras.",["Divido a comida. Uma tropa faminta não trabalha.","Pergunto se ele tem autorização do Ministério.","Escondo o saco e nego tudo."],[3,1,0]],
 ["Qual é a melhor forma de administrar uma cidade?",["Com planejamento, diálogo e transporte eficiente.","Com uma patrulha em cada esquina.","Deixando tudo para o cavalo mais bonito."],[3,1,0]],
 ["Um rato oferece informações secretas.",["Escuto. Informação é poder.","Prendo o rato imediatamente.","Peço queijo como pagamento."],[3,0,2]],
 ["A economia está em crise. O que priorizar?",["Diversificar a produção e proteger os trabalhadores.","Produzir apenas cenouras.","Imprimir dinheiro com a cara de um cavalo."],[3,0,1]],
 ["Qual seria seu lema?",["Nenhuma espécie deve controlar tudo.","Quatro patas, uma só lei.","Relinchar primeiro, perguntar depois."],[3,1,0]]
];let qi=0,qscore=0;
function renderQuiz(){const q=quiz[qi];$("aptCount").textContent=`PERGUNTA ${qi+1} DE 5`;$("aptBar").style.width=((qi+1)/5*100)+"%";$("aptQuestion").textContent=q[0];$("aptFeedback").textContent="Escolha uma resposta."; $("aptNext").disabled=true;$("aptAnswers").innerHTML="";q[1].forEach((a,i)=>{const b=document.createElement("button");b.className="choice-btn";b.textContent=a;b.addEventListener("click",()=>{document.querySelectorAll("#aptAnswers button").forEach(x=>x.disabled=true);b.classList.add("chosen");qscore+=q[2][i];$("aptFeedback").textContent="Resposta registrada pelo Ministério. Não é possível apagar."; $("aptNext").disabled=false;});$("aptAnswers").appendChild(b);});}
$("aptNext").addEventListener("click",()=>{if(qi<4){qi++;renderQuiz();}else{$("aptAnswers").innerHTML="";$("aptNext").disabled=true;$("aptQuestion").textContent="Avaliação concluída.";$("aptResult").textContent=qscore>=13?"PERFIL: CAVALO DIPLOMATA — você tenta resolver tudo conversando. Perigoso para o regime.":qscore>=8?"PERFIL: BUROCRATA EQUINO — sabe preencher formulários e evitar decisões.": "PERFIL: POTRO DO CAOS — o Conselho quer conversar com você. Traga um advogado.";}});renderQuiz();
