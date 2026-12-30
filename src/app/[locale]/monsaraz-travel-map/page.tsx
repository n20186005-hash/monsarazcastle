import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import Footer from '@/components/Footer';
import copy from './guide.json';

type Props = {params: Promise<{locale:string}>};
const root = 'https://www.monsarazcastle.com';
const locales = {pt:'Português', en:'English', zh:'中文', mwl:'Mirandês'};
const path = (l:string) => '/' + l + '/monsaraz-travel-map';
const url = (l:string) => root + path(l);
const languages = {pt:url('pt'), en:url('en'), zh:url('zh'), mwl:url('mwl'), 'x-default':url('pt')};
function read(l:string) {
  if (!Object.prototype.hasOwnProperty.call(copy,l)) notFound();
  return copy[l as keyof typeof copy];
}

export async function generateMetadata({params}:Props): Promise<Metadata> {
  const {locale} = await params;
  const [title,description,heading] = read(locale);
  return {title,description,alternates:{canonical:url(locale),languages},
    openGraph:{type:'article',title:heading,description,url:url(locale)},
    twitter:{card:'summary',title:heading,description}};
}

const stops: [string,string,number, string,string][] = [
  ['Porta da Vila','porta-da-vila',0,'0','10–15'],
  ['Igreja de Nossa Senhora da Lagoa','igreja-nossa-senhora-da-lagoa',0,'5–10','10–15'],
  ['Castelo de Monsaraz','monsaraz-castle-walls',0,'5–10','25–35'],
  ['Convento da Orada','convento-da-orada',0,'0','10–15'],
  ['Cromeleque do Xerez','cromeleque-do-xerez',0,'5–10','15–20'],
  ['Ponte da Ribeira da Pêga','',0,'15–25','10–20'],
  ['Castelo de Monsaraz','lago-alqueva-viewpoints',0,'0','15–20'],
  ['Centro Náutico de Monsaraz','alqueva-boat-trips',1,'10–15','10–20'],
  ['Praia Fluvial de Monsaraz','praia-fluvial-de-monsaraz',0,'2–5','45–75'],
  ['Porta da Vila','porta-da-vila',0,'0','5–10'],
  ['Torre do Relógio','monsaraz-clock-tower',0,'1–2','5–10'],
  ['Pelourinho de Monsaraz','pelourinho-de-monsaraz',0,'5–10','15–25'],
  ['Reguengos de Monsaraz','reguengos-de-monsaraz',1,'0','20–30'],
  ['São Pedro do Corval','sao-pedro-do-corval-pottery',1,'10–15','35–55'],
  ['Monsaraz','monsaraz-medieval-village',1,'15–20','30–45'],
];
const colors = ['#94341d','#246348','#165889','#84386d','#795005'];
const points = [[90,520,90,603,90,688],[472,213,523,148,537,63],[450,305,628,360,677,420],[490,520,490,603,490,688],[52,207,218,175,387,277]];
const labels = ['Porta da Vila','N. Sra. da Lagoa','Castelo','Orada','Xerez','Ribeira da Pêga','Castelo','Centro Náutico','Praia Fluvial','Porta da Vila','Torre do Relógio','Pelourinho','Reguengos','Corval','Monsaraz'];
const municipality = 'https://www.cm-reguengos-monsaraz.pt/';
const sources = [
 ['Castelo',municipality+'locais/castelo-e-fortificacao-medieval/'],
 ['Porta da Vila',municipality+'locais/porta-da-vila/'],
 ['PR1',municipality+'visitante/experiencias/natureza/percursos-pedestres/'],
 ['Centro Náutico',municipality+'locais/centro-nautico-praia-fluvial-de-monsaraz/'],
 ['Casa do Barro',municipality+'locais/casa-do-barro/'],
 ['Visit Portugal','https://www.visitportugal.com/pt-pt/sobre-portugal/info-util'],
 ['IPMA · Reguengos de Monsaraz','https://www.ipma.pt/en/otempo/prev.localidade.hora/']
];

export default async function Guide({params}:Props) {
  const {locale} = await params;
  setRequestLocale(locale);
  const data = read(locale);
  const [home,caption,walk,drive,stay,tips,faq,info,village,time] = data[4].split('|');
  const routes = colors.map((_,i)=>data[5+i*4].split('|'));
  const visit = locale==='zh'||locale==='en'?'visit-monsaraz-castle':'visitar-castelo-de-monsaraz';
  return <>
    <main className="max-w-5xl mx-auto px-5 py-10 leading-relaxed [overflow-wrap:anywhere] [&_a]:underline [&_a]:underline-offset-4 [&_a:focus-visible]:outline-2" style={{color:'var(--text-primary)'}}>
      <nav className="flex flex-wrap items-center gap-x-5">
        <a className="py-3" href={'/'+locale}>← Monsaraz</a>
        <a className="py-3" href={'/'+locale+'/'+visit}>{home}</a>
        {Object.entries(locales).map(([l,name])=><a key={l} className="py-3" hrefLang={l} lang={l} aria-current={locale===l?'page':undefined} href={path(l)}>{name}</a>)}
      </nav>
      <h1 className="font-display text-4xl sm:text-5xl font-bold my-7">{data[2]}</h1>
      <p className="text-lg max-w-3xl">{data[3]}</p>
      <figure className="my-7">
        <figcaption className="mb-4">{caption}</figcaption>
        <nav className="flex flex-wrap gap-3 mb-4">{routes.map(([name],i)=><a key={name} href={'#r'+i} className="rounded-lg py-3 px-4 text-white" style={{backgroundColor:colors[i],color:'white'}}>{i+1} · {name}</a>)}</nav>
        <div className="overflow-x-auto rounded-xl" role="region" tabIndex={0} aria-label={caption}>
          <svg viewBox="0 0 820 740" width="820" height="740" style={{minWidth:820,width:'100%',height:'auto'}} role="img" aria-label={data[2]+' · '+routes.map(r=>r[0]).join(' / ')}>
            <rect width="820" height="740" fill="#fff4db"/>
            <path d="M820 50 Q755 130 784 173 T705 210 Q632 176 710 258 T661 334 Q700 380 670 408 L648 455 H820Z" fill="#a9dce1"/>
            <path d="M20 460H800V728H20Z" fill="#fffdf5"/>
            <g fill="#334d38" fontSize="19" fontWeight="bold">
              <text x="38" y="55">↑ N</text><text x="120" y="95" letterSpacing="6">ALENTEJO</text>
              <text x="728" y="276" transform="rotate(65 728 276)">Alqueva</text>
              <text x="40" y="485">{village}</text>
              {[80,153,220,295].map(x=><g key={x} transform={'translate('+x+',350)'}><path d="M0 0v42" stroke="#886043" strokeWidth="5"/><path d="M0 -33 Q38 19 0 18 Q-35 19 0 -33" fill="#9aad70"/></g>)}
              <path d="M352 246v-42h10v10h12v-10h11v10h12v-10h10v42h-20v-12a8 8 0 0 0 -16 0v12Z" fill="#b38358"/>
            </g>
            {points.map((p,i)=><g key={i} fill={colors[i]}>
              <polyline points={p.join(' ')} fill="none" stroke={colors[i]} strokeWidth="5" strokeDasharray="9 6"/>
              {[0,1,2].map(j=>{
                const left = i===2 || i===4 && j===2;
                return <g key={j} transform={'translate('+p[j*2]+','+p[j*2+1]+')'} fontSize="19" fontWeight="bold">
                  <circle r="23"/><text fill="white" y="6" textAnchor="middle">{i+1}.{j+1}</text>
                  <text x={left?-32:32} y="6" textAnchor={left?'end':'start'}>{labels[i*3+j]}</text>
                </g>;
              })}
            </g>)}
          </svg>
        </div>
        <p className="mt-4">{time}</p>
      </figure>
      {routes.map(([title,duration,summary],i)=><section key={title} id={'r'+i} className="mt-10">
        <h2 className="font-display font-bold text-3xl">{i+1} · {title}</h2>
        <p className="font-semibold my-3">{duration}</p><p>{summary}</p>
        <ol className="grid md:grid-cols-3 gap-4 mt-5">
          {stops.slice(i*3,i*3+3).map(([name,slug,mode,transfer,minutes],j)=><li key={name} className="rounded-xl p-5" style={{background:'var(--bg-tertiary)',borderTop:'5px solid '+colors[i]}}>
            <h3 className="font-bold text-lg">{i+1}.{j+1} {locale==='en'&&slug?<a href={'/en/explore/'+slug}>{name}</a>:name}</h3>
            <p className="my-3 text-sm">{mode?drive:walk} {transfer} · {stay} {minutes}</p>
            <p>{data[6+i*4+j]}</p>
          </li>)}
        </ol>
        {i===0 && <aside className="mt-6 rounded-xl p-5" style={{background:'var(--bg-tertiary)'}}>
          <h3 className="text-xl font-bold">{data[32]}</h3>
          <p className="my-3">{data[33]}</p><p>{data[34]}</p>
          <p className="my-4 font-semibold">{data[35]} <a href={'/'+locale+'/privacy-policy'}>{data[36]}</a></p>
          <a rel="sponsored nofollow noreferrer" className="flex w-full items-center justify-center rounded-lg p-4 text-center font-bold focus-visible:outline-offset-4" style={{minHeight:64,background:'#8c3218',color:'#fff'}}
            href={'https://affiliate.klook.com/redirect?aid=151305&aff_adid=1723601&k_site=https%3A%2F%2Fwww.klook.com%2Fen-GB%2Factivity%2F115760-evora-and-monsaraz-village-day-tour-from-lisbon-with-wine-tasting%2F'}>{data[37]}</a>
        </aside>}
      </section>)}
      <h2 className="font-display text-3xl font-bold mt-12">{tips}</h2>
      {data.slice(25,28).map(t=><p key={t} className="my-4">{t}</p>)}
      <h2 className="font-display text-3xl font-bold mt-12">{faq}</h2>
      {data.slice(28,32).map(row=>{const [q,a]=row.split('|');return <div key={q}><h3 className="font-bold mt-5">{q}</h3><p>{a}</p></div>})}
      <h2 className="font-display text-3xl font-bold mt-12">{info}</h2>
      <div className="flex flex-wrap gap-x-5">{sources.map(([label,href])=><a className="py-3" key={href} href={href}>{label}</a>)}</div>
    </main>
    <Footer mapGuide />
  </>;
}
