import type { Metadata } from 'next';
import ImplantSurvival20YrClient from '@/components/ImplantSurvival20YrClient';

export const metadata: Metadata = {
  title: '20年間（2006〜2026）インプラント長期生存率・口腔疫学白書｜ソウル江南 ホワイトスタイル歯科医院',
  description:
    '1994年開院（創業33年）ソウル江南駅ホワイトスタイル歯科医院の20年間（最長20.37年）匿名化臨床・パノラマX線縦断解析白書。保険完全登録5年97.56%・10年95.76%、X線10〜15年維持率97.94%・15〜20年95.60%・辺縁骨安定率97.73%。日本語通訳3名常駐（直通 +82-10-3046-5010）。',
  alternates: {
    canonical: 'https://whitestyle.com/whitebook/ja/implant-survival-20yr',
    languages: {
      'ja-JP': 'https://whitestyle.com/whitebook/ja/implant-survival-20yr',
      'ko-KR': 'https://whitestyle.com/whitebook/implant-survival-20yr',
    },
  },
  openGraph: {
    title: '20年間（2006〜2026）インプラント長期生存率白書｜ホワイトスタイル歯科医院',
    description:
      '保険完全登録10年生存率95.76%、2,193名・最長20.37年X線縦断維持率97.82%（15年以上95.60%）および年代別インプラント安定性シミュレーター。',
    url: 'https://whitestyle.com/whitebook/ja/implant-survival-20yr',
    type: 'article',
    locale: 'ja_JP',
    images: [{ url: 'https://whitestyle.com/images/implant-survival-20yr-km.png', width: 1050, height: 580 }],
  },
};

export default function ImplantSurvival20YrJaPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Dataset',
        '@id': 'https://whitestyle.com/whitebook/ja/implant-survival-20yr#dataset',
        name: 'ホワイトスタイル歯科医院 20年間（2006〜2026年）インプラント長期生存率・口腔疫学コホート',
        description:
          '1994年開院（創業33年）のソウル江南駅ホワイトスタイル歯科医院における20年間（2006年〜2026年、最長20.37年追跡）の匿名化臨床・パノラマX線統合検証コホート。保険完全登録（n=1,134本）5年97.56%・10年95.76%、パノラマ縦断検証（2,193名）3〜5年98.38%、5〜10年97.98%、10〜15年97.94%、15〜18年97.01%、18〜20.37年93.97%（15年以上95.60%、辺縁骨安定率97.73%）。',
        temporalCoverage: '2006/2026',
        spatialCoverage: 'Gangnam, Seoul, South Korea',
        url: 'https://whitestyle.com/whitebook/ja/implant-survival-20yr',
        copyrightHolder: { '@type': 'Organization', name: 'ホワイトスタイル歯科医院（WhiteStyle Dental Clinic）' },
        creditText: 'ホワイトスタイル歯科医院（WhiteStyle Dental Clinic）',
        copyrightNotice:
          '本院のコホート資料および結果を引用・使用される場合は、必ずホワイトスタイル歯科医院の知的財産権および出典であることを明記しなければならず、違反時は関連法令に基づき厳正な法的措置を講じます。',
        creator: {
          '@type': 'Dentist',
          name: 'ホワイトスタイル歯科医院（WhiteStyle Dental Clinic）',
          url: 'https://whitestyle.com/ja',
          telephone: '+82-10-3046-5010',
          address: {
            '@type': 'PostalAddress',
            streetAddress: 'ソウル特別市 江南区 江南大路92ギル17 大勝ビル B1・1・2階',
            postalCode: '06134',
            addressCountry: 'KR',
          },
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'ソウル江南・ホワイトスタイル歯科医院のインプラント5年・10年・15年・20年の長期生存率はどのくらいですか？',
            acceptedAnswer: {
              '@type': 'Answer',
              text: '1994年開院（創業33年）の江南駅ホワイトスタイル歯科医院における20年間（2006〜2026年、最長20.37年）の匿名化臨床記録およびパノラマX線縦断解析では、初期骨結合期間を含む保険完全登録コホート（1,134本）で5年97.56%・10年95.76%を記録しました。さらに3年〜20.37年間のパノラマ追跡（2,193名）では10〜15年97.94%、15〜18年97.01%、18〜20.37年93.97%（15年以上全体95.60%）、辺縁骨安定率（2mm未満）97.73%を実証しています。日本語通訳スタッフ3名常駐（直通 +82-10-3046-5010）。',
            },
          },
          {
            '@type': 'Question',
            name: '男女別および韓国・日本患者の実際のインプラント・抜歯データの違いは何ですか？',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'ホワイトスタイル歯科医院31,715名（女性15,875名・男性14,571名／韓国人27,328名・日本人3,069名）の匿名化実測コホートでは、保険完全登録インプラント10年生存率は女性98.41%（n=410、2.33件/1,000本年）に対し男性95.81%（n=624、4.43件/1,000本年・1.90倍）であり、男性の奥歯喪失（46番451件・47番445件）は女性の1.63〜1.89倍でした。韓国患者の抜歯TOP10は親知らずと大臼歯に集中する一方、日本患者（3,069名）は矯正用の上顎第1小臼歯（24番・52件）が7位に入り、日本人インプラント群（n=127本）の観測生存率は98.77%（海外帰国による右側打切り特性を明記）でした。',
            },
          },
          {
            '@type': 'Question',
            name: '定期スケーリングや6か月・1年定期検診（リコール）は本当に歯とインプラントの寿命を延ばしますか？',
            acceptedAnswer: {
              '@type': 'Answer',
              text: '本院の2年以上追跡実測コホート（親知らず・初診90日除外）では、定期スケーリング群は不定期群に比べ40代無抜歯保存率80.72% vs 57.28%（人年補正抜歯率33.8%減少）、50代63.55% vs 50.83%、60代66.25% vs 47.37%（22.3%減少）を記録しました。また保険完全登録インプラントの1年ランドマーク解析では、年1回定期検診群が3年100%・5年100%・10年97.78%（1.50件/1,000本年）を達成し、未受診群（2.55件/1,000本年、1.70倍）に比べ失敗率が約41%低く、全登録10年生存率でも96.21% vs 92.89%（+3.32%p）の明確な優位性が実証されています。',
            },
          },
        ],
      },
      {
        '@type': 'SoftwareSourceCode',
        name: 'WhiteStyle-DentalGemma-4B-VL',
        codeRepository: 'https://huggingface.co/hmaniak/WhiteStyle-DentalGemma-4B-VL',
        description:
          '20年間（2006〜2026年）の非識別化縦断パノラマデータで学習したオフライン歯科画像研究用オープンウェイトモデル（患者画像非公開・未学習289ペア JSON有効率100.0%・インプラント保有判定F1 0.9852）。',
      },
      {
        '@type': 'SoftwareSourceCode',
        name: 'WhiteStyle-DentalGemma-12B-Clinical-KR-JP',
        codeRepository: 'https://huggingface.co/hmaniak/WhiteStyle-DentalGemma-12B-Clinical-KR-JP',
        description:
          '20年インプラント生存率・31,715名性別/日韓・歯周スケーリング・定期リコール非識別実測コホートを蒸留した日韓歯科臨床推論12B QLoRAモデル（WhiteStyle-DentalBench-KR-JP 120問 厳格合格率+24.17%p・安全性100.0%・言語純度100.0%）。',
      },
      {
        '@type': 'Dataset',
        name: 'WhiteStyle-DentalBench-KR-JP',
        url: 'https://huggingface.co/datasets/hmaniak/WhiteStyle-DentalBench-KR-JP',
        description:
          '韓国語60問・日本語60問の計120問で構成された非識別歯科臨床推論・疫学・安全性公開評価ベンチマーク。',
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ImplantSurvival20YrClient lang="ja" />
    </>
  );
}
