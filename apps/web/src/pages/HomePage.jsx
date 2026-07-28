import React from 'react';
import { Truck, Wind, Sparkles, Droplets, ShieldCheck, Star, CheckCircle2, PackageCheck, ChevronRight } from 'lucide-react';
const HERO = 'https://horizons-cdn.hostinger.com/f47a3018-167b-4dbe-b858-db6c18e82601/20c8b3932c0409d98ebf864a3a267ac8.jpg';
const RESULTS = ['https://horizons-cdn.hostinger.com/f47a3018-167b-4dbe-b858-db6c18e82601/52562198313a5fe20141507c434397bc.png', 'https://horizons-cdn.hostinger.com/f47a3018-167b-4dbe-b858-db6c18e82601/c98a2b5c7d0b84fe70a5aba15e892eea.png', 'https://horizons-cdn.hostinger.com/f47a3018-167b-4dbe-b858-db6c18e82601/fa01a043dd404bfd3536957f3a8fc215.png', 'https://horizons-cdn.hostinger.com/f47a3018-167b-4dbe-b858-db6c18e82601/df3d6cb956bf9729f16b6f46a5a27d0a.png'];

// Substitua pelo seu link de afiliado / checkout externo
const AFFILIATE_URL = 'https://seu-link-de-afiliado.com';

// Cole aqui as URLs dos seus 3 vídeos de prova social (ex.: link de arquivo .mp4)
const VIDEOS = ['https://youtube.com/embed/VIxmzE_8MiA?feature=share', 'https://youtube.com/embed/0fkZScvNLiI', 'https://youtube.com/embed/VIxmzE_8MiA'];
const beneficios = [{
  icon: Wind,
  t: 'Reduz o volume',
  d: 'Controla o frizz e deixa os fios alinhados por muito mais tempo.'
}, {
  icon: Sparkles,
  t: 'Efeito liso espelhado',
  d: 'Aquele brilho de salão, com fios lisos e naturais.'
}, {
  icon: Droplets,
  t: 'Com proteína da seda',
  d: 'Fórmula rica que age no córtex e nas cutículas dos fios.'
}, {
  icon: ShieldCheck,
  t: 'Ajuda a reduzir o frizz',
  d: 'Devolve elasticidade e maciez, deixando os fios tratados.'
}];
function Badge({
  icon: Icon,
  children
}) {
  return <div className="inline-flex items-center gap-2 rounded-full border border-yellow-500/40 bg-yellow-500/10 px-4 py-2 text-sm font-semibold text-yellow-200">
      <Icon className="h-4 w-4" strokeWidth={2.2} />
      {children}
    </div>;
}
function BuyButton({
  children = 'QUERO ADQUIRIR AGORA',
  className = ''
}) {
  return <a href={AFFILIATE_URL} target="_blank" rel="noopener noreferrer" className={`cta-pulse inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-b from-yellow-300 to-yellow-500 px-8 py-4 text-lg font-black text-black shadow-lg transition active:scale-[0.98] ${className}`}>
      {children}
      <ChevronRight className="h-5 w-5" strokeWidth={2.6} />
    </a>;
}
function PriceTag() {
  return <div className="inline-flex flex-col items-center rounded-2xl border border-yellow-500/30 bg-black/40 px-6 py-4">
      <span className="rounded-full bg-red-600 px-3 py-0.5 text-xs font-extrabold uppercase tracking-wide text-white">Oferta por tempo limitado</span>
      <span className="mt-2 text-sm font-semibold text-yellow-100/60 line-through">de R$ 299,90</span>
      <span className="flex items-end gap-1 leading-none">
        <span className="mb-1 text-lg font-bold text-yellow-200">por R$</span>
        <span className="gold-text text-5xl font-black" style={{
        fontFamily: 'Playfair Display, serif'
      }}>179,90</span>
      </span>
      <span className="mt-1 text-xs font-semibold text-yellow-100/70"></span>
    </div>;
}
export default function HomePage() {
  return <div className="min-h-screen bg-[#0a0805] text-yellow-50">
      {/* announcement bar */}
      <div className="w-full bg-gradient-to-r from-yellow-700 via-yellow-400 to-yellow-700 text-black text-center text-xs sm:text-sm font-extrabold py-2 px-3 tracking-wide">
        PAGAMENTO NA ENTREGA · FRETE GRÁTIS · APENAS R$ 179,90
      </div>

      {/* HERO */}
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(245,197,66,0.18),transparent_55%)]" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-5 py-10 md:grid-cols-2 md:py-16">
          <div className="order-2 md:order-1">
            <div className="mb-4 flex flex-wrap gap-2">
              <Badge icon={PackageCheck}>Pagamento na entrega</Badge>
              <Badge icon={Truck}>Frete grátis</Badge>
            </div>
            <h1 className="font-black leading-[0.95] tracking-tight"><span className="block text-2xl sm:text-3xl text-yellow-100/90">Progressiva</span><span className="gold-text block text-4xl sm:text-6xl" style={{
              fontFamily: "\"Playfair Display\", serif"
            }}>Diamond Glow +&nbsp;<br />Escova Alisadora</span></h1>
            <p className="mt-4 max-w-md text-base text-yellow-100/80 sm:text-lg">
              O efeito liso espelhado que você via só no salão, agora feito em casa.
              Reduz o volume, controla o frizz e devolve o brilho aos seus fios.
            </p>
            <ul className="mt-5 space-y-2 text-sm text-yellow-100/85">
              {['Você só paga quando o produto chegar na sua casa', 'Reduz o volume dos fios', 'Efeito liso e brilho espelhado', 'Fórmula com proteína da seda'].map(t => <li key={t} className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-yellow-400" strokeWidth={2.2} /> {t}
                </li>)}
            </ul>
            <div className="mt-7">
              <PriceTag />
            </div>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <BuyButton>PEÇA AGORA</BuyButton>
              <span className="text-sm font-semibold text-yellow-200/80">Pagamento na entrega · Frete grátis</span>
            </div>
          </div>
          <div className="relative order-1 md:order-2">
            <img src={HERO} alt="Kit Progressiva Diamond Glow com escova alisadora e frete grátis" className="w-full rounded-2xl border border-yellow-500/20 shadow-[0_20px_60px_rgba(0,0,0,0.6)]" loading="eager" />
          </div>
        </div>
      </header>

      {/* TRUST STRIP */}
      <section className="border-y border-yellow-500/15 bg-black/30">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 px-5 py-8 sm:grid-cols-3">
          {[{
          icon: PackageCheck,
          t: 'Pagamento na entrega',
          d: 'Você só paga quando o produto chegar na sua casa.'
        }, {
          icon: Truck,
          t: 'Frete grátis',
          d: 'Enviamos sem custo de entrega para você.'
        }, {
          icon: ShieldCheck,
          t: 'Compra segura',
          d: 'Sem risco: pague apenas ao receber o pedido.'
        }].map(x => <div key={x.t} className="flex items-start gap-3 rounded-xl border border-yellow-500/15 bg-yellow-500/[0.03] p-4">
              <x.icon className="mt-0.5 h-7 w-7 shrink-0 text-yellow-400" strokeWidth={1.8} />
              <div>
                <p className="font-bold text-yellow-100">{x.t}</p>
                <p className="text-sm text-yellow-100/70">{x.d}</p>
              </div>
            </div>)}
        </div>
      </section>

      {/* BENEFITS */}
      <section className="mx-auto max-w-6xl px-5 py-14">
        <h2 className="text-center text-3xl font-extrabold sm:text-4xl">
          Por que a <span className="gold-text">Diamond Glow</span> conquista tanta gente
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-yellow-100/70">
          Uma progressiva vegetal desenvolvida para transformar a rotina do seu cabelo, com resultado visível e fios saudáveis.
        </p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {beneficios.map(b => <div key={b.t} className="rounded-2xl border border-yellow-500/20 bg-gradient-to-b from-yellow-500/[0.06] to-transparent p-6">
              <div className="mb-4 inline-flex rounded-xl bg-yellow-500/15 p-3">
                <b.icon className="h-6 w-6 text-yellow-300" strokeWidth={1.8} />
              </div>
              <h3 className="text-lg font-bold text-yellow-100">{b.t}</h3>
              <p className="mt-1 text-sm text-yellow-100/70">{b.d}</p>
            </div>)}
        </div>
        <div className="mt-10 flex justify-center">
          <BuyButton>ADQUIRIR MINHA DIAMOND GLOW</BuyButton>
        </div>
      </section>

      {/* RESULTS GALLERY */}
      <section className="border-y border-yellow-500/15 bg-black/30 py-14">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="text-center text-3xl font-extrabold sm:text-4xl">Resultados que falam por si</h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-yellow-100/70">
            Fios alinhados, brilho espelhado e muito menos frizz. Veja o efeito da Diamond Glow.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {RESULTS.map((src, i) => <div key={src} className="overflow-hidden rounded-xl border border-yellow-500/20">
                <img src={src} alt={`Resultado ${i + 1} da progressiva Diamond Glow: cabelo liso e brilhante`} className="h-full w-full object-cover transition duration-500 hover:scale-105" loading="lazy" />
              </div>)}
          </div>
          <p className="mt-4 text-center text-xs text-yellow-100/50">
            Imagens ilustrativas. Os resultados podem variar de acordo com o tipo de cabelo e a aplicação.
          </p>
        </div>
      </section>

      {/* HOW TO USE */}
      <section className="mx-auto max-w-4xl px-5 py-14">
        <h2 className="text-center text-3xl font-extrabold sm:text-4xl">Simples de aplicar em casa</h2>
        <ol className="mt-8 space-y-4">
          {['Divida os cabelos em partes e aplique o produto mecha por mecha, da raiz às pontas.', 'Deixe agir de 30 a 50 minutos, conforme o volume dos fios.', 'Enxágue retirando o excesso, seque e finalize com a prancha ou a escova alisadora inclusa.'].map((t, i) => <li key={i} className="flex items-start gap-4 rounded-xl border border-yellow-500/15 bg-yellow-500/[0.03] p-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-yellow-400 font-black text-black">{i + 1}</span>
              <p className="text-yellow-100/85">{t}</p>
            </li>)}
        </ol>
      </section>

      {/* TESTIMONIALS + VIDEO SOCIAL PROOF */}
      <section className="border-y border-yellow-500/15 bg-black/30 py-14">
        <div className="mx-auto max-w-5xl px-5">
          <h2 className="text-center text-3xl font-extrabold sm:text-4xl">O que dizem nossas clientes</h2>

          {/* video slots */}
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {VIDEOS.map((v, i) => <div key={i} className="overflow-hidden rounded-2xl border border-yellow-500/25 bg-black/50">
                {v ? <video src={v} controls playsInline className="aspect-[9/16] h-full w-full object-cover" /> : <div className="flex aspect-[9/16] w-full flex-col items-center justify-center gap-2 p-4 text-center text-yellow-100/50">
                    <PackageCheck className="h-8 w-8 text-yellow-400/60" />
                    <span className="text-sm font-semibold">Espaço para o vídeo {i + 1}</span>
                    <span className="text-xs">Adicione a URL em VIDEOS no código.</span>
                  </div>}
              </div>)}
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[{
            n: 'Juliana M.',
            c: 'Meu cabelo ficou liso e com um brilho incrível. Valeu cada centavo!'
          }, {
            n: 'Patrícia R.',
            c: 'O frizz sumiu e o volume reduziu bastante. A escova de brinde é ótima.'
          }, {
            n: 'Camila S.',
            c: 'Chegou rápido e com frete grátis. O efeito espelhado é real, recomendo demais.'
          }].map(t => <div key={t.n} className="rounded-2xl border border-yellow-500/20 bg-yellow-500/[0.04] p-6">
                <div className="mb-2 flex gap-0.5">
                  {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />)}
                </div>
                <p className="text-sm text-yellow-100/85">&ldquo;{t.c}&rdquo;</p>
                <p className="mt-3 text-sm font-bold text-yellow-200">{t.n}</p>
              </div>)}
          </div>
          <div className="mt-10 flex justify-center">
            <BuyButton>QUERO OS MESMOS RESULTADOS</BuyButton>
          </div>
        </div>
      </section>

      {/* FINAL OFFER CTA */}
      <section className="mx-auto max-w-2xl px-5 py-16 text-center">
        <div className="rounded-3xl border border-yellow-500/30 bg-gradient-to-b from-yellow-500/[0.08] to-transparent p-8">
          <div className="mb-4 flex flex-wrap justify-center gap-2">
            <Badge icon={PackageCheck}>Pagamento na entrega</Badge>
            <Badge icon={Truck}>Frete grátis</Badge>
          </div>
          <h2 className="text-2xl font-extrabold sm:text-3xl">Garanta a sua Diamond Glow</h2>
          <p className="mt-2 text-sm text-yellow-100/70">
            <strong className="text-yellow-200">Pagamento na entrega</strong> e <strong className="text-yellow-200">frete grátis</strong>: você só paga quando o produto chegar.
          </p>
          <div className="mt-6 flex justify-center">
            <PriceTag />
          </div>
          <div className="mt-7 flex justify-center">
            <BuyButton className="w-full sm:w-auto">QUERO PAGAR NA ENTREGA</BuyButton>
          </div>
        </div>
      </section>

      <footer className="border-t border-yellow-500/15 px-5 py-8 text-center text-xs text-yellow-100/50">
        <p className="font-bold text-yellow-100/80">Progressiva Diamond Glow</p>
        <p className="mt-1">Progressiva vegetal · Uso externo · Produto para maiores de 18 anos.</p>
        <p className="mt-1">Em caso de sensibilização, interrompa o uso. Mantenha fora do alcance de crianças.</p>
        <p className="mt-2">© {new Date().getFullYear()} Diamond Glow. Todos os direitos reservados.</p>
      </footer>
    </div>;
}