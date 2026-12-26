import { getLocale, getTranslations } from 'next-intl/server';

const copy = {
  pt: ['Consulte a previsão oficial do IPMA para Reguengos de Monsaraz antes da visita.', 'Consultar a previsão do IPMA'],
  en: ['Check the official IPMA forecast for Reguengos de Monsaraz before visiting.', 'Open the IPMA forecast'],
  zh: ['出发前可在葡萄牙海洋与大气研究所查看雷根古什-迪蒙萨拉什的官方天气预报。', '查看 IPMA 官方预报'],
  mwl: ['Previsão oficial do IPMA para Reguengos de Monsaraz.', 'Consultar a previsão do IPMA'],
} as const;

export default async function WeatherSection() {
  const t = await getTranslations('weather');
  const locale = await getLocale();
  const [intro, label] = copy[locale as keyof typeof copy] ?? copy.pt;

  return (
    <section id="weather" className="section-padding" style={{ background: 'var(--bg-secondary)' }}>
      <div className="max-w-5xl mx-auto">
        <h2 className="font-display text-3xl sm:text-4xl font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>
          {t('title')}
        </h2>
        <p className="text-sm mb-8 max-w-3xl" style={{ color: 'var(--text-muted)' }}>{intro}</p>
        <div className="rounded-xl p-8" style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)' }}>
          <a className="underline" href="https://www.ipma.pt/en/otempo/prev.localidade.hora/">{label}</a>
        </div>
      </div>
    </section>
  );
}
