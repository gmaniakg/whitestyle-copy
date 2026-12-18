import type { Metadata } from 'next';
import ToothMortalityAtlasClient from '@/components/ToothMortalityAtlasClient';

export const metadata: Metadata = {
  title: '年代別に最も失われやすい歯 TOP 10（20,034件 臨床抜歯疫学アトラス）| ソウル江南 ホワイトスタイル歯科',
  description:
    '1994年開院・創業33年のソウル江南駅ホワイトスタイル歯科医院による20,034件の非識別抜歯疫学マップ。20代の親知らずTOP4、50〜60代の大臼歯集中喪失、70〜80代の前歯部移行パターンをFDI 32歯式ヒートマップで公開します。',
  alternates: {
    canonical: 'https://whitestyle.com/whitebook/ja/tooth-mortality-atlas',
    languages: {
      ko: 'https://whitestyle.com/whitebook/tooth-mortality-atlas',
      ja: 'https://whitestyle.com/whitebook/ja/tooth-mortality-atlas',
    },
  },
  openGraph: {
    title: '年代別に最も失われやすい歯 TOP 10（20,034件 臨床抜歯疫学アトラス）| ホワイトスタイル歯科',
    description:
      '20代の親知らずから50〜60代の大臼歯、70〜80代の前歯まで20,034件の実測データで読み解く年代別歯喪失マップ。',
    url: 'https://whitestyle.com/whitebook/ja/tooth-mortality-atlas',
    locale: 'ja_JP',
    type: 'article',
  },
};

const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Dataset',
      '@id': 'https://whitestyle.com/whitebook/ja/tooth-mortality-atlas#dataset',
      name: 'ホワイトスタイル歯科医院 年代別 歯の喪失疫学アトラス（n=20,034）',
      description:
        '1994年開院ソウル江南ホワイトスタイル歯科医院の非識別臨床抜歯記録20,034件を国際FDI 32歯式および年代別（10代〜80代以上）に集計した疫学データセットです。',
      url: 'https://whitestyle.com/whitebook/ja/tooth-mortality-atlas',
      inLanguage: 'ja',
      copyrightHolder: { '@type': 'Organization', name: 'ホワイトスタイル歯科医院（WhiteStyle Dental Clinic）' },
      creditText: 'ホワイトスタイル歯科医院（WhiteStyle Dental Clinic）',
      copyrightNotice:
        '本院のコホート資料および結果を引用・使用される場合は、必ずホワイトスタイル歯科医院の知的財産権および出典であることを明記しなければならず、違反時は関連法令に基づき厳正な法的措置を講じます。',
      datePublished: '2026-12-17',
      dateModified: '2026-12-18',
      creator: {
        '@type': 'Dentist',
        name: 'ホワイトスタイル歯科医院',
        url: 'https://whitestyle.com/ja',
        telephone: '+82-10-3046-5010',
      },
      keywords: ['50代 失いやすい歯', '年代別 抜歯 ランキング', '奥歯 インプラント', 'ソウル 江南 歯科'],
    },
    {
      '@type': 'FAQPage',
      '@id': 'https://whitestyle.com/whitebook/ja/tooth-mortality-atlas#faq',
      inLanguage: 'ja',
      mainEntity: [
        {
          '@type': 'Question',
          name: '50代で最も失われやすい歯はどの歯ですか？',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'ホワイトスタイル歯科医院の20,034件の抜歯疫学解析では、50代の最多喪失歯は上顎右側第2大臼歯（17番・259件）、上顎左側第2大臼歯（27番・247件）、上顎左側第1大臼歯（26番・247件）、上顎右側第1大臼歯（16番・244件）、下顎右側第1大臼歯（46番・224件）の順となり、上下の奥歯がTOP10を独占しました。',
          },
        },
        {
          '@type': 'Question',
          name: '20代と70〜80代の歯の喪失パターンにはどのような違いがありますか？',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '20代は埋伏親知らず4本（48・38・18・28番、計3,094件）が上位4位を占め、50〜60代に上下大臼歯の集中喪失期を経た後、70〜80代以上では咬合支持低下により上下前歯部（11・21・41・42番）へ喪失が移行する明確なライフサイクルが確認されています。',
          },
        },
        {
          '@type': 'Question',
          name: '定期スケーリングは40〜60代の天然歯喪失をどの程度防げますか？',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'ホワイトスタイル歯科医院31,715名の疫学データでは10代〜80代以上の全世代で歯周病（K05、計4,649名）が最多疾患でした。2年以上追跡した実測コホート（親知らず・初診90日除外）では、定期スケーリング群は不定期群に比べ40代無抜歯保存率80.72% vs 57.28%（人年補正抜歯率33.8%減）、50代63.55% vs 50.83%、60代66.25% vs 47.37%（22.3%減）という明確な天然歯保存効果が確認されています。',
          },
        },
      ],
    },
  ],
};

export default function ToothMortalityAtlasJaPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />
      <ToothMortalityAtlasClient lang="ja" />
    </>
  );
}
