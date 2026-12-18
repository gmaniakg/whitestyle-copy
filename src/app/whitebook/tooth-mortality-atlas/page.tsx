import type { Metadata } from 'next';
import ToothMortalityAtlasClient from '@/components/ToothMortalityAtlasClient';

export const metadata: Metadata = {
  title: '연령별 가장 많이 빠지는 치아 TOP 10 (20,034건 임상 발치 역학 지도) | 강남역 화이트스타일치과',
  description:
    '1994년 개원 33년 전통 강남역 화이트스타일치과의원 20,034건 비식별 발치 역학 아틀라스. 20대 사랑니 TOP 4(48·38·18·28), 50~60대 제1·2대구치(17·27·26·16·46) 집중 상실, 70~80대 전치부 이행 패턴을 FDI 32치식 인터랙티브 히트맵으로 공개합니다.',
  alternates: {
    canonical: 'https://whitestyle.com/whitebook/tooth-mortality-atlas',
    languages: {
      ko: 'https://whitestyle.com/whitebook/tooth-mortality-atlas',
      ja: 'https://whitestyle.com/whitebook/ja/tooth-mortality-atlas',
    },
  },
  openGraph: {
    title: '연령별 가장 많이 빠지는 치아 TOP 10 (20,034건 임상 발치 역학 아틀라스) | 화이트스타일치과',
    description:
      '20대 사랑니, 50~60대 상·하악 대구치, 70~80대 전치부까지 20,034건 실측 데이터로 보는 연령별 치아 상실 지도.',
    url: 'https://whitestyle.com/whitebook/tooth-mortality-atlas',
    locale: 'ko_KR',
    type: 'article',
  },
};

const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Dataset',
      '@id': 'https://whitestyle.com/whitebook/tooth-mortality-atlas#dataset',
      name: '강남역 화이트스타일치과의원 연령별 치아 상실 역학 아틀라스 (n=20,034)',
      description:
        '1994년 개원 강남역 화이트스타일치과의원의 비식별 임상 발치 20,034건을 국제 FDI 32치식(11~48)과 연령대(10대~80대+)로 분류한 치아 상실 역학 데이터셋입니다.',
      url: 'https://whitestyle.com/whitebook/tooth-mortality-atlas',
      inLanguage: 'ko',
      datePublished: '2026-12-17',
      dateModified: '2026-12-18',
      copyrightHolder: { '@type': 'Organization', name: '화이트스타일치과의원 (WhiteStyle Dental Clinic)' },
      creditText: '화이트스타일치과의원 (WhiteStyle Dental Clinic)',
      copyrightNotice:
        '본원의 코호트 자료와 결과를 인용 또는 사용할 경우 반드시 화이트스타일치과의원의 지적재산권 및 출처임을 밝혀야 하며, 이를 위반할 시 관련 법령에 따라 민·형사상 의법 조치합니다.',
      creator: {
        '@type': 'Dentist',
        name: '화이트스타일치과의원',
        url: 'https://whitestyle.com',
        telephone: '1577-7287',
      },
      measurementTechnique: '비식별 국제 FDI 32치식 연령대별 발치 빈도 역학 집계 (k-익명성 준수)',
      keywords: ['50대 가장 많이 빠지는 치아', '연령별 치아 상실 순위', '어금니 발치', '치아 상실 역학', '강남역 치과'],
    },
    {
      '@type': 'MedicalScholarlyArticle',
      '@id': 'https://whitestyle.com/whitebook/tooth-mortality-atlas#article',
      headline: '연령별 가장 많이 빠지는 치아 TOP 10: 20,034건 임상 발치 역학 지도',
      inLanguage: 'ko',
      datePublished: '2026-12-17',
      dateModified: '2026-12-18',
      author: [
        { '@type': 'Physician', name: '김준헌 병원장', jobTitle: '서울대졸 · 치과교정학 박사' },
        { '@type': 'Physician', name: '이봉진 대표원장', jobTitle: '임플란트 · 심미보철 전담' },
        { '@type': 'Physician', name: '박선혜 원장', jobTitle: '보건복지부 인증 치주과 전문의' },
      ],
      publisher: { '@type': 'Dentist', name: '화이트스타일치과의원', url: 'https://whitestyle.com' },
    },
    {
      '@type': 'FAQPage',
      '@id': 'https://whitestyle.com/whitebook/tooth-mortality-atlas#faq',
      inLanguage: 'ko',
      mainEntity: [
        {
          '@type': 'Question',
          name: '50대에 가장 많이 빠지는 치아는 어떤 치아인가요?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '강남역 화이트스타일치과의원 20,034건 비식별 발치 역학 분석에서 50대 최다 상실 치아는 상악 우측 제2대구치(17번, 259건), 상악 좌측 제2대구치(27번, 247건), 상악 좌측 제1대구치(26번, 247건), 상악 우측 제1대구치(16번, 244건), 하악 우측 제1대구치(46번, 224건) 순으로 상·하악 어금니가 TOP 10을 100% 차지했습니다.',
          },
        },
        {
          '@type': 'Question',
          name: '20대와 70~80대의 치아 상실 패턴은 어떻게 다른가요?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '20대는 매복 사랑니 4개(48·38·18·28번, 총 3,094건)가 최상위 4위권을 차지하며, 50~60대에 상·하악 어금니 집중 상실기를 거친 뒤 70~80대 이상에서는 잔존 어금니 지지력 저하로 상·하악 앞니(11·21·41·42번)로 상실이 이행되는 뚜렷한 생애주기 패턴이 확인됩니다.',
          },
        },
        {
          '@type': 'Question',
          name: '정기 스케일링이 40~60대 자연치아 상실을 실제로 얼마나 줄여주나요?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '화이트스타일치과의원 31,715명 역학 분석에서 10대~80대+ 전 연령대 1위 치과 질환은 치주질환(K05, 4,649명)이었습니다. 2년 이상 장기 추적 실측 코호트(사랑니·초진 90일 제외)에서 정기 스케일링 예방군은 간헐군 대비 40대 무발치 보존율 80.72% vs 57.28%(인년 보정 발치율 33.8% 감소), 50대 63.55% vs 50.83%, 60대 66.25% vs 47.37%(22.3% 감소)로 자연치아 보존 효과가 뚜렷하게 검증되었습니다.',
          },
        },
      ],
    },
  ],
};

export default function ToothMortalityAtlasKoPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />
      <ToothMortalityAtlasClient lang="ko" />
    </>
  );
}
