// Validação manual de publicação; não altera o site, DNS ou campanhas.
// Node >= 20: node scripts/verify-public-seo.mjs --self-test
// node scripts/verify-public-seo.mjs https://redestelasdeprotecoes.com.br
// Informe explicitamente o domínio canônico aprovado. Falhas retornam código 1.
// A verificação é conservadora: exige conteúdo HTML inicial, não substitui a inspeção renderizada.
const paths = [
  "/distritos/vila-clementino",
  "/distritos/chacara-santo-antonio",
  "/distritos/jardim-america",
  "/distritos/jardim-europa",
  "/distritos/jardim-paulistano",
  "/distritos/vila-olimpia",
  "/distritos/pompeia",
  "/distritos/higienopolis",
  "/distritos/vila-madalena",
  "/distritos/analia-franco",
  "/distritos/jardim-sao-paulo"
];
function check(origin, pages, paths) {
  const errors=[];
  const normalize=s=>s.replace(/\/+$/,"");
  const has=(route,status=200)=>{const p=pages[route]; if(!p||p.status!==status)errors.push(`${route}: HTTP esperado ${status}, recebido ${p?.status ?? "sem resposta"}`); return p;};
  const home=has("/");
  const sm=has("/sitemap.xml");
  const robots=has("/robots.txt");
  const locs=[...(sm?.body||"").matchAll(/<loc>\s*([^<]+)\s*<\/loc>/gi)].map(m=>normalize(m[1].trim()));
  const set=new Set(locs);
  if(!locs.length) errors.push("Sitemap sem URLs");
  if(set.size!==locs.length)errors.push("Sitemap com URLs repetidas");
  if(locs.some(u=>!u.startsWith(origin+"/")&&u!==origin))errors.push("Sitemap com host divergente");
  if(!robots?.body?.split(/\r?\n/).some(s=>s.trim().toLowerCase()==="sitemap: "+origin.toLowerCase()+"/sitemap.xml"))errors.push("Robots sem referência ao sitemap canônico");
  const seen=new Set();
  for(const route of paths){
    const p=has(route);
    const url=origin+route;
    if(!set.has(url))errors.push(`${route}: ausente no sitemap`);
    if(!p||p.status!==200)continue;
    if(normalize(p.final||"")!==url)errors.push(`${route}: URL final divergente`);
    if(p.body===home?.body||seen.has(p.body))errors.push(`${route}: HTML duplicado`);
    seen.add(p.body);
    const directives=[...p.body.matchAll(/<meta\b[^>]*>/gi)].filter(m=>/\bname\s*=\s*["'](?:robots|googlebot|bingbot|oai-searchbot|perplexitybot)["']/i.test(m[0])).map(m=>m[0].match(/\bcontent\s*=\s*["']([^"']*)["']/i)?.[1]||"");
    if(directives.some(v=>/\b(?:noindex|none)\b/i.test(v)))errors.push(`${route}: meta robots impede indexação`);
    if(/\b(?:noindex|none)\b/i.test(p.robotsHeader||""))errors.push(`${route}: X-Robots-Tag impede indexação ou exige revisão`);
    const canon=[...p.body.matchAll(/<link\b[^>]*>/gi)].filter(m=>/\brel\s*=\s*["']canonical["']/i.test(m[0])).map(m=>m[0].match(/\bhref\s*=\s*["']([^"']+)["']/i)?.[1]);
    if(canon.length!==1||normalize(canon[0]||"")!==url)errors.push(`${route}: canonical inválido`);
    if(!/<h1\b[^>]*>\s*[\s\S]+?<\/h1>/i.test(p.body))errors.push(`${route}: H1 ausente no HTML inicial`);
    if(!/<a\b[^>]*\bhref\s*=\s*["'](?:\/(?!\/)|https:\/\/)/i.test(p.body))errors.push(`${route}: nenhum link navegável no HTML inicial`);
    const schemas=[...p.body.matchAll(/<script\b[^>]*\btype\s*=\s*["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
    if(!schemas.length)errors.push(`${route}: JSON-LD ausente`);
    for(const m of schemas){try{JSON.parse(m[1]);}catch{errors.push(`${route}: JSON-LD inválido`);}}
  }
  has("/distritos/seo-audit-rota-inexistente-20261209",404);
  return {ok:errors.length===0,errors,total:locs.length,checked:paths.length};
}
function selfTest(check,paths) {
 const origin="https://example.test";
 const badRoute="/distritos/seo-audit-rota-inexistente-20261209";
 const good={"/":{status:200,body:"home"},"/sitemap.xml":{status:200,body:"<urlset>"+paths.map(r=>`<url><loc>${origin+r}</loc></url>`).join("")+"</urlset>"},"/robots.txt":{status:200,body:`User-agent: *\nSitemap: ${origin}/sitemap.xml`},[badRoute]:{status:404,body:"not found"}};
 for(const route of paths)good[route]={status:200,final:origin+route,body:`<link rel="canonical" href="${origin+route}"><h1>${route}</h1><a href="/">Início</a><script type="application/ld+json">{"@type":"Service"}</script>`};
 const failed=[];
 if(!check(origin,good,paths).ok)failed.push("valid fixture");
 const p=paths[0];
 const duplicate={...good,[p]:{status:200,final:origin+p,body:"home"},[badRoute]:{status:200,body:"home"}};
 const d=check(origin,duplicate,paths);
 if(d.ok||!d.errors.some(s=>s.includes("HTML duplicado"))||!d.errors.some(s=>s.includes("HTTP esperado 404")))failed.push("fallback");
 const missing={...good,"/sitemap.xml":{status:200,body:"<urlset/>"}};
 if(check(origin,missing,paths).ok)failed.push("sitemap");
 const wrong={...good,[p]:{...good[p],body:good[p].body.replace(`href="${origin+p}"`,`href="${origin}/"`)}};
 if(!check(origin,wrong,paths).errors.some(s=>s.includes("canonical inválido")))failed.push("canonical");
 const json={...good,[p]:{...good[p],body:good[p].body.replace('{"@type":"Service"}','{oops}')}};
 if(!check(origin,json,paths).errors.some(s=>s.includes("JSON-LD inválido")))failed.push("schema");
 const blocked={...good,[p]:{...good[p],body:good[p].body+'<meta content="noindex, follow" name="googlebot">'}};
 if(!check(origin,blocked,paths).errors.some(s=>s.includes("meta robots impede")))failed.push("meta noindex");
 const header={...good,[p]:{...good[p],robotsHeader:"googlebot: noindex"}};
 if(!check(origin,header,paths).errors.some(s=>s.includes("X-Robots-Tag")))failed.push("header noindex");
 if(failed.length)throw new Error("Falhas: "+failed.join(", "));
 return "7 cenários de teste aprovados";
}
async function main() {
  if(process.argv[2]==="--self-test"){console.log(selfTest(check,paths));return;}
  const origin=(process.argv[2]||"").replace(/\/+$/,"");
  if(!/^https:\/\/(?:www\.)?redestelasdeprotecoes\.com\.br$/.test(origin))throw new Error("Informe a origem HTTPS canônica da Rede & Proteção.");
  const routes=["/","/sitemap.xml","/robots.txt",...paths,"/distritos/seo-audit-rota-inexistente-20261209"];
  const pages=Object.fromEntries(await Promise.all(routes.map(async route=>{
    try{
      const response=await fetch(origin+route,{headers:{"User-Agent":"RedeProtecao-SEO-Audit/1.0","Cache-Control":"no-cache"},signal:AbortSignal.timeout(15000)});
      return [route,{status:response.status,final:response.url,robotsHeader:response.headers.get("x-robots-tag"),body:await response.text()}];
    }catch(error){console.error(route,String(error));return [route,{status:null,body:""}];}
  })));
  const result=check(origin,pages,paths);
  console.log(JSON.stringify(result,null,2));
  if(!result.ok)process.exitCode=1;
}
main().catch(error=>{console.error(error);process.exitCode=1;});
