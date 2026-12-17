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
            name: '男女別および韓国・日本のインプラント・歯周管理の違いは何ですか？',
            acceptedAnswer: {
              '@type': 'Answer',
              text: '大規模レジストリ（PMC11856851）では男性は喫煙や強い咬合力により女性に比べ脱落リスクが約1.21倍（2.53% vs 1.93%）高い一方、女性は50〜60代閉経後の骨密度低下と薄い前歯部唇側骨への配慮が重要です。また日韓比較研究（BMJ Open 2018・PMC6278802）では歯周病有病率（CPI≥3）が韓国31.4%・日本42.1%と報告されており、日本はインプラントが原則自費診療であることから、専任日本語通訳3名常駐の最短2〜4回短期集中渡韓プログラムと帰国後LINE長期フォローを提供しています。',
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
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ImplantSurvival20YrClient lang="ja" />
    </>
  );
}
