import { lazy, Suspense } from 'react';
import Header from './Header';
import Hero from './Hero';
import Footer from './Footer';
import FloatingWhatsApp from './FloatingWhatsApp';
import { ImageProvider } from '../context/ImageContext';
import { CONTACT_INFO } from '../data/protectionData';
import { getTopicPath, serviceTopics } from '../data/serviceTopics';

const ApplicationsGrid = lazy(() => import('./ApplicationsGrid'));
const GalleryShowcase = lazy(() => import('./GalleryShowcase'));
const FreeQuoteAdvisor = lazy(() => import('./FreeQuoteAdvisor'));
const TechnicalSpecs = lazy(() => import('./TechnicalSpecs'));
const SafetyAudit = lazy(() => import('./SafetyAudit'));
const FaqSection = lazy(() => import('./FaqSection'));
const ContactCta = lazy(() => import('./ContactCta'));

const DeferredSection = ({ children }: { children: React.ReactNode }) => (
  <Suspense fallback={<div className="min-h-24 bg-white" aria-hidden="true" />}>{children}</Suspense>
);

export default function HomePage() {
  const scrollToSection = (id: string) => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById(id)?.scrollIntoView({ behavior: reduceMotion ? 'instant' : 'smooth' });
  };

  const handleOpenWhatsapp = (customMsg?: string) => {
    const text =
      customMsg ||
      'Olá! Gostaria de um orçamento gratuito e sem compromisso para redes de proteção para janelas e sacadas.';
    window.open(
      `https://wa.me/${CONTACT_INFO.phoneClean}?text=${encodeURIComponent(text)}`,
      '_blank',
    );
  };

  return (
    <ImageProvider>
      <div id="site-root" className="min-h-screen flex flex-col bg-zinc-50 text-zinc-900 font-sans antialiased">
        <a
          href="#conteudo-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-white focus:px-4 focus:py-3 focus:font-semibold focus:text-sky-900"
        >
          Pular para o conteúdo principal
        </a>
        <Header onScrollTo={scrollToSection} />
        <main id="conteudo-principal" tabIndex={-1} className="flex-1">
          <Hero
            onOpenAdvisor={() => scrollToSection('orcamento-gratuito')}
            onOpenWhatsapp={() => handleOpenWhatsapp()}
          />
          <section className="bg-emerald-950 text-white border-y border-emerald-900">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-300">Conforto sem insetos</p>
                <h2 className="text-xl font-bold">Doutor das Telas — telas mosquiteiras para janelas e portas</h2>
                <p className="mt-1 text-sm text-emerald-100">Conheça nossa marca especializada em kits de tela mosquiteira sob medida, modelos com velcro, de correr, moldura removível e acessórios.</p>
              </div>
              <div className="flex shrink-0 flex-col items-start gap-2 sm:items-end">
                <a href="https://doutordastelas.com.br/catalogo" className="inline-flex items-center justify-center rounded-lg bg-white px-5 py-3 text-sm font-bold text-emerald-950 hover:bg-emerald-50 transition-colors">
                  Acessar catálogo Doutor das Telas
                </a>
                <a href="/telas-mosquiteiras" className="text-sm font-semibold text-emerald-100 underline underline-offset-4">Conhecer os modelos e serviços</a>
              </div>
            </div>
          </section>
          <section aria-labelledby="servicos-seo" className="border-b border-zinc-200 bg-white py-12">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <h2 id="servicos-seo" className="text-2xl font-bold text-zinc-900 sm:text-3xl">Instalação de redes de proteção por ambiente</h2>
              <p className="mt-3 max-w-3xl text-zinc-600">Escolha o serviço para conhecer as aplicações, os cuidados antes da instalação e como solicitar orçamento.</p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {serviceTopics.map((topic) => (
                  <li key={topic.slug}>
                    <a href={getTopicPath(topic)} className="flex h-full items-center justify-between gap-3 rounded-lg border border-zinc-200 bg-zinc-50 px-4 py-4 font-semibold text-sky-800 hover:border-sky-500 hover:bg-sky-50 focus-visible:outline-2 focus-visible:outline-sky-600">
                      {topic.name}<span aria-hidden="true">→</span>
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-sky-800">
                <a className="underline underline-offset-4" href="/areas-atendidas">Ver regiões e bairros atendidos</a>
                <a className="underline underline-offset-4" href="/blog/quanto-custa-rede-de-protecao-em-sao-paulo/">Quanto custa instalar rede de proteção?</a>
                <a className="underline underline-offset-4" href="/blog/quando-trocar-rede-de-protecao/">Quando trocar uma rede de proteção?</a>
              </div>
            </div>
          </section>
          <div className="defer-render"><DeferredSection><ApplicationsGrid onSelectService={() => scrollToSection('orcamento-gratuito')} /></DeferredSection></div>
          <div className="defer-render"><DeferredSection><GalleryShowcase onOpenAdvisor={() => scrollToSection('orcamento-gratuito')} /></DeferredSection></div>
          <div className="defer-render"><DeferredSection><FreeQuoteAdvisor onOpenWhatsappWithMsg={handleOpenWhatsapp} /></DeferredSection></div>
          <div className="defer-render"><DeferredSection><TechnicalSpecs /></DeferredSection></div>
          <div className="defer-render"><DeferredSection><SafetyAudit /></DeferredSection></div>
          <div className="defer-render"><DeferredSection><FaqSection /></DeferredSection></div>
          <div className="defer-render"><DeferredSection><ContactCta /></DeferredSection></div>
        </main>
        <Footer onScrollTo={scrollToSection} />
        <FloatingWhatsApp />
      </div>
    </ImageProvider>
  );
}
