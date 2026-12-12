import { useEffect } from 'react';
import { Building2, CheckCircle2, ClipboardList, MessageCircle, MapPin, ShieldCheck } from 'lucide-react';
import { CONTACT_INFO } from '../data/protectionData';

const ROOT_URL = 'https://www.redestelasdeprotecoes.com.br';
const CANONICAL = `${ROOT_URL}/parcerias-imobiliarias/`;

const faqs = [
  {
    question: 'Como uma imobiliária pode solicitar atendimento para um imóvel?',
    answer: 'A imobiliária ou o corretor pode entrar em contato pelo WhatsApp, informar o bairro, o tipo de imóvel e os vãos que precisam de proteção. Fotos e medidas aproximadas ajudam na avaliação inicial.',
  },
  {
    question: 'Quais serviços podem ser avaliados?',
    answer: 'A equipe pode avaliar redes de proteção para janelas, sacadas, varandas, escadas e outros vãos residenciais, considerando as características do imóvel e a necessidade apresentada.',
  },
  {
    question: 'A empresa atende imóveis ocupados e imóveis em preparação para locação ou venda?',
    answer: 'O atendimento pode ser consultado para imóveis residenciais em diferentes etapas. Prazo, disponibilidade, acesso e condições de instalação são confirmados caso a caso.',
  },
  {
    question: 'Existe comissão ou tabela especial para imobiliárias?',
    answer: 'As condições de parceria devem ser combinadas diretamente com a equipe comercial. Nenhuma comissão, desconto ou condição fixa é presumida nesta página.',
  },
];

export default function RealEstatePartnershipPage() {
  const message = encodeURIComponent('Olá! Sou de uma imobiliária/corretor e gostaria de conversar sobre parceria com a Doutor das Redes – Rede & Proteção. Atendemos um imóvel em: ');
  const whatsappUrl = `https://wa.me/${CONTACT_INFO.phoneClean}?text=${message}`;

  useEffect(() => {
    document.title = 'Parceria com Imobiliárias e Corretores | Doutor das Redes – Rede & Proteção';
    const description = 'Parceria para imobiliárias, corretores e administradoras: solicite avaliação de redes de proteção para janelas, sacadas e áreas residenciais em São Paulo, Grande São Paulo e litoral.';
    let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!meta) { meta = document.createElement('meta'); meta.name = 'description'; document.head.appendChild(meta); }
    meta.content = description;
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) { canonical = document.createElement('link'); canonical.rel = 'canonical'; document.head.appendChild(canonical); }
    canonical.href = CANONICAL;

    const schema = {
      '@context': 'https://schema.org',
      '@graph': [
        { '@type': 'WebPage', '@id': `${CANONICAL}#pagina`, url: CANONICAL, name: document.title, description, inLanguage: 'pt-BR', about: { '@id': `${ROOT_URL}/#empresa` } },
        { '@type': 'Service', '@id': `${CANONICAL}#parceria`, name: 'Atendimento de redes de proteção para imobiliárias e corretores', serviceType: 'Avaliação e instalação de redes de proteção em imóveis residenciais', provider: { '@id': `${ROOT_URL}/#empresa` }, areaServed: [{ '@type': 'City', name: 'São Paulo' }, { '@type': 'AdministrativeArea', name: 'Grande São Paulo' }, { '@type': 'Place', name: 'Litoral de São Paulo' }], url: CANONICAL },
        { '@type': 'FAQPage', '@id': `${CANONICAL}#perguntas`, mainEntity: faqs.map((item) => ({ '@type': 'Question', name: item.question, acceptedAnswer: { '@type': 'Answer', text: item.answer } })) },
        { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Início', item: `${ROOT_URL}/` }, { '@type': 'ListItem', position: 2, name: 'Parcerias imobiliárias', item: CANONICAL }] },
      ],
    };
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'real-estate-partnership-schema';
    script.text = JSON.stringify(schema);
    document.getElementById(script.id)?.remove();
    document.head.appendChild(script);
    return () => script.remove();
  }, []);

  return (
    <main className="min-h-screen bg-zinc-50 text-zinc-900">
      <header className="border-b border-zinc-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-4">
          <ShieldCheck className="h-8 w-8 text-sky-700" />
          <div>
            <p className="font-black leading-tight">Doutor das Redes</p>
            <p className="text-sm font-semibold text-sky-700">Rede & Proteção</p>
          </div>
        </div>
      </header>

      <section className="bg-sky-950 text-white">
        <div className="mx-auto max-w-6xl px-4 py-16 lg:py-20">
          <p className="mb-4 inline-flex items-center gap-2 text-sm font-bold text-sky-200"><Building2 className="h-4 w-4" /> Para imobiliárias, corretores e administradoras</p>
          <h1 className="max-w-4xl text-4xl font-black leading-tight sm:text-5xl">Parceria em redes de proteção para imóveis residenciais</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-sky-100">Conte com a Doutor das Redes – Rede & Proteção para avaliar soluções de proteção em janelas, sacadas, varandas e outros vãos de imóveis em São Paulo, Grande São Paulo e litoral.</p>
          <a href={whatsappUrl} className="mt-8 inline-flex items-center gap-2 rounded-md bg-emerald-500 px-6 py-3 font-bold text-white hover:bg-emerald-600"><MessageCircle className="h-5 w-5" /> Conversar sobre parceria</a>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-2">
        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-sky-700">Atendimento profissional</p>
          <h2 className="mt-2 text-3xl font-bold">Apoio para imóveis em venda, locação ou ocupação</h2>
          <p className="mt-5 leading-7 text-zinc-700">Corretores e equipes de imobiliárias podem encaminhar solicitações de avaliação quando proprietários ou moradores precisam instalar ou revisar redes de proteção. Cada imóvel é analisado conforme as dimensões, o tipo de abertura, as condições de fixação e as regras do condomínio.</p>
          <p className="mt-4 leading-7 text-zinc-700">O contato inicial pode ser feito com fotos, medidas aproximadas, bairro e uma breve descrição do serviço. A disponibilidade, o prazo e o orçamento são confirmados individualmente.</p>
        </div>
        <aside className="border border-zinc-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold">O que informar no primeiro contato</h2>
          <ul className="mt-5 space-y-3 text-zinc-700">
            {['Nome da imobiliária ou do corretor', 'Bairro e cidade do imóvel', 'Tipo de ambiente: janela, sacada, varanda ou escada', 'Fotos e medidas aproximadas, se disponíveis', 'Prazo desejado para avaliação'].map((item) => <li key={item} className="flex gap-2"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />{item}</li>)}
          </ul>
        </aside>
      </section>

      <section className="border-y border-zinc-200 bg-white py-14">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold">Soluções que podem ser avaliadas</h2>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ['Janelas', 'Proteção de vãos em quartos, salas, cozinhas e áreas de serviço.'],
              ['Sacadas e varandas', 'Avaliação do vão, da fachada e das condições de instalação.'],
              ['Crianças e pets', 'Escolha da solução conforme o ambiente e a necessidade informada.'],
              ['Escadas e outros vãos', 'Análise de áreas internas que exigem proteção adicional.'],
            ].map(([name, detail]) => <article key={name} className="border border-zinc-200 bg-zinc-50 p-5"><h3 className="font-bold">{name}</h3><p className="mt-2 text-sm leading-6 text-zinc-600">{detail}</p></article>)}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid gap-8 md:grid-cols-2">
          <div><h2 className="text-3xl font-bold">Região de atendimento</h2><p className="mt-4 leading-7 text-zinc-700">São Paulo, Grande São Paulo e litoral paulista. A disponibilidade para cada endereço é confirmada no momento da solicitação.</p><p className="mt-4 flex items-center gap-2 font-semibold text-sky-800"><MapPin className="h-5 w-5" /> Atendimento regional sob consulta</p></div>
          <div className="border border-zinc-200 bg-white p-6"><h2 className="text-xl font-bold">Como iniciar</h2><ol className="mt-4 space-y-3 text-zinc-700"><li className="flex gap-3"><ClipboardList className="h-5 w-5 shrink-0 text-sky-700" /> Envie os dados básicos do imóvel.</li><li className="flex gap-3"><ShieldCheck className="h-5 w-5 shrink-0 text-sky-700" /> A equipe avalia a necessidade e as informações.</li><li className="flex gap-3"><MessageCircle className="h-5 w-5 shrink-0 text-sky-700" /> Receba retorno para combinar orçamento e disponibilidade.</li></ol><a href={whatsappUrl} className="mt-6 inline-flex items-center gap-2 rounded-md bg-emerald-600 px-5 py-3 font-bold text-white hover:bg-emerald-700"><MessageCircle className="h-5 w-5" /> Solicitar contato comercial</a></div>
        </div>
      </section>

      <section className="border-t border-zinc-200 bg-zinc-100 py-14">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-3xl font-bold">Perguntas frequentes sobre parceria</h2>
          <div className="mt-7 divide-y divide-zinc-300 border-y border-zinc-300">{faqs.map((item) => <details key={item.question} className="py-5"><summary className="cursor-pointer font-bold">{item.question}</summary><p className="pt-3 leading-7 text-zinc-700">{item.answer}</p></details>)}</div>
        </div>
      </section>

      <footer className="bg-zinc-950 px-4 py-8 text-center text-sm text-zinc-300">
        <p className="font-bold">Doutor das Redes – Rede & Proteção</p>
        <p className="mt-2">São Paulo, Grande São Paulo e litoral</p>
        <p className="mt-2"><a className="underline" href={whatsappUrl}>WhatsApp {CONTACT_INFO.whatsappDisplay}</a> · <a className="underline" href={ROOT_URL}>Site oficial</a></p>
      </footer>
    </main>
  );
}
