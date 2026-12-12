import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

export const campaignNeighborhoodNames = ["Vila Clementino", "Chácara Santo Antônio", "Jardim América", "Jardim Europa", "Jardim Paulistano", "Vila Olímpia", "Pompeia", "Higienópolis", "Vila Madalena", "Anália Franco", "Jardim São Paulo"];

export const districtNames = [
  'Água Rasa','Alto de Pinheiros','Anhanguera','Aricanduva','Artur Alvim','Barra Funda','Bela Vista','Belém','Bom Retiro','Brás','Brasilândia','Brooklin','Butantã','Cachoeirinha','Cambuci','Campo Belo','Campo Grande','Campo Limpo','Cangaíba','Capão Redondo','Carrão','Casa Verde','Cidade Ademar','Cidade Dutra','Cidade Líder','Cidade Tiradentes','Consolação','Cursino','Ermelino Matarazzo','Freguesia do Ó','Grajaú','Guaianases','Iguatemi','Ipiranga','Itaim Bibi','Itaim Paulista','Itaquera','Jabaquara','Jaçanã','Jaguara','Jaguaré','Jaraguá','Jardim Ângela','Jardim Helena','Jardim Paulista','Jardim São Luís','José Bonifácio','Lajeado','Lapa','Liberdade','Limão','Mandaqui','Marsilac','Moema','Mooca','Morumbi','Parelheiros','Pari','Parque do Carmo','Pedreira','Penha','Perdizes','Perus','Pinheiros','Pirituba','Ponte Rasa','Raposo Tavares','República','Rio Pequeno','Sacomã','Santa Cecília','Santana','Santo Amaro','São Domingos','São Lucas','São Mateus','São Miguel','São Rafael','Sapopemba','Saúde','Sé','Socorro','Tatuapé','Tremembé','Tucuruvi','Vila Andrade','Vila Curuçá','Vila Formosa','Vila Guilherme','Vila Jacuí','Vila Leopoldina','Vila Maria','Vila Mariana','Vila Matilde','Vila Medeiros','Vila Prudente','Vila Sônia', ...campaignNeighborhoodNames
];
export const regionalNames = ['ABC Paulista','Santo André','São Bernardo do Campo','São Caetano do Sul','Diadema','Mauá','Ribeirão Pires','Rio Grande da Serra','Barueri','Alphaville','Granja Viana','Osasco','Guarulhos','Mogi das Cruzes','Atibaia','Arujá','Santana de Parnaíba'];
export const coastalNeighborhoods = [
  ...['Guilhermina','Aviação','Canto do Forte','Vila Tupi','Ocian','Boqueirão','Vila Caiçara'].map((name) => ({ name, city: 'Praia Grande', citySlug: 'praia-grande' })),
  ...['Ponta da Praia','Aparecida','Embaré','Boqueirão','Gonzaga','Pompéia','José Menino'].map((name) => ({ name, city: 'Santos', citySlug: 'santos' })),
];
export const serviceTopicSlugs = ['rede-de-protecao-para-janelas','rede-de-protecao-para-sacadas','rede-de-protecao-para-gatos','rede-de-protecao-para-criancas','rede-de-protecao-para-piscinas','rede-de-protecao-para-escadas','rede-de-protecao-para-galpoes','rede-de-protecao-para-beach-tennis','rede-anti-passaro'];
export const guideSlugs = ['ranking-bairros-condominios-sao-paulo','como-proteger-gatos-em-apartamento'];
export const blogSlugs = JSON.parse(readFileSync('src/data/blogArticles.json', 'utf8')).articles.map((article) => article.slug);
export const slugify = (value) => value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
export const root = 'https://www.redestelasdeprotecoes.com.br';
const urls = [root + '/parcerias-imobiliarias/', root + '/', root + '/rede-de-protecao', root + '/telas-mosquiteiras', root + '/areas-atendidas', root + '/blog/', ...blogSlugs.map((slug) => `${root}/blog/${slug}/`), ...guideSlugs.map((slug) => `${root}/guias/${slug}`), ...serviceTopicSlugs.flatMap((slug) => [`${root}/servicos/${slug}`, `${root}/${slug}`]), ...districtNames.map((name) => `${root}/distritos/${slugify(name)}`), ...regionalNames.map((name) => `${root}/atendimento/${slugify(name)}`), ...coastalNeighborhoods.map(({ name, citySlug }) => `${root}/${citySlug}/${slugify(name)}`)];
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((url) => `  <url><loc>${url}</loc></url>`).join('\n')}\n</urlset>\n`;
mkdirSync('public', { recursive: true });
writeFileSync('public/sitemap.xml', xml);
console.log(`Generated ${urls.length} sitemap URLs.`);
