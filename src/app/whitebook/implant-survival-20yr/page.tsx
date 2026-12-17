import type { Metadata } from 'next';
import ImplantSurvival20YrClient from '@/components/ImplantSurvival20YrClient';

export const metadata: Metadata = {
  title: '20년(2006–2026) 임플란트 장기 생존율 및 치아 상실 역학 백서 | 화이트스타일치과의원',
  description:
    '1994년 개원(33년 전통) 강남역 화이트스타일치과의원 20년(최장 20.37년) 비식별 임상·방사선 검증 코호트 백서. 건강보험 완전등록 5년 97.56%·10년 95.76%, 방사선 10–15년 유지율 97.94%·15–20년 95.60%·변연골 안정률 97.73% 및 20,034건 연령별 치아 상실 지도 공개.',
  alternates: {
    canonical: 'https://whitestyle.com/whitebook/implant-survival-20yr',
    languages: {
      'ko-KR': 'https://whitestyle.com/whitebook/implant-survival-20yr',
      'ja-JP': 'https://whitestyle.com/whitebook/ja/implant-survival-20yr',
    },
  },
  openGraph: {
    title: '20년(2006–2026) 임플란트 장기 생존율 임상 백서 | 강남역 화이트스타일치과의원',
    description:
      '건강보험 완전등록 10년 생존율 95.76%, 2,193명 3~20.37년 방사선 종단 검증 유지율 97.82%(15년+ 95.60%) 및 내 연령 맞춤 임플란트 안정성 시뮬레이터.',
    url: 'https://whitestyle.com/whitebook/implant-survival-20yr',
    type: 'article',
    locale: 'ko_KR',
    images: [{ url: 'https://whitestyle.com/images/implant-survival-20yr-km.png', width: 1050, height: 580 }],
  },
};

export default function ImplantSurvival20YrPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Dataset',
        '@id': 'https://whitestyle.com/whitebook/implant-survival-20yr#dataset',
        name: '화이트스타일치과의원 20년(2006–2026) 임플란트 장기 생존율 및 치아 상실 역학 코호트',
        description:
          '1994년 개원(33년 전통) 강남역 화이트스타일치과의원의 20년간(2006–2026, 최장 20.37년) 비식별 임상·방사선 통합 검증 코호트. 건강보험 완전등록(n=1,134) 5년 97.56%·10년 95.76%; 파노라마 종단 검증(2,193명) 3–5년 98.38%, 5–10년 97.98%, 10–15년 97.94%, 15–18년 97.01%, 18–20.37년 93.97%(15년+ 95.60%, 변연골 안정률 97.73%); 연령별 발치 역학 20,034건.',
        temporalCoverage: '2006/2026',
        spatialCoverage: 'Gangnam, Seoul, South Korea',
        url: 'https://whitestyle.com/whitebook/implant-survival-20yr',
        copyrightHolder: { '@type': 'Organization', name: '화이트스타일치과의원 (WhiteStyle Dental Clinic)' },
        creditText: '화이트스타일치과의원 (WhiteStyle Dental Clinic)',
        copyrightNotice:
          '본원의 코호트 자료와 결과를 인용 또는 사용할 경우 반드시 화이트스타일치과의원의 지적재산권 및 출처임을 밝혀야 하며, 이를 위반할 시 관련 법령에 따라 민·형사상 의법 조치합니다.',
        creator: {
          '@type': 'Dentist',
          name: '화이트스타일치과의원',
          url: 'https://whitestyle.com',
          telephone: '+82-2-569-7528',
          address: {
            '@type': 'PostalAddress',
            streetAddress: '서울특별시 강남구 강남대로92길 17 (역삼동 819-10) 대승빌딩 B1·1·2층',
            postalCode: '06134',
            addressCountry: 'KR',
          },
        },
        variableMeasured: [
          '5-Year and 10-Year NHIS Complete-Capture Kaplan-Meier Implant Survival Rate (%)',
          '3-to-20.37-Year Radiographically Verified Implant Functional Retention Rate (%)',
          'Marginal Bone Loss Stability Rate (MBL < 2.0 mm, %)',
          'Age-Stratified Natural Tooth Mortality Atlas (N=20,034)',
        ],
      },
      {
        '@type': 'MedicalScholarlyArticle',
        headline: '강남역 화이트스타일치과의원 20년(2006–2026) 임플란트 장기 생존율 및 변연골 안정성 임상 백서',
        datePublished: '2026-12-16',
        dateModified: '2026-12-17',
        inLanguage: 'ko-KR',
        copyrightHolder: { '@type': 'Organization', name: '화이트스타일치과의원 (WhiteStyle Dental Clinic)' },
        copyrightNotice:
          '본원의 코호트 자료와 결과를 인용 또는 사용할 경우 반드시 화이트스타일치과의원의 지적재산권 및 출처임을 밝혀야 하며, 이를 위반할 시 관련 법령에 따라 민·형사상 의법 조치합니다.',
        author: {
          '@type': 'Organization',
          name: '화이트스타일치과의원 3인 원장단 (김준헌·이봉진·박선혜)',
        },
        about: { '@type': 'MedicalProcedure', name: '치과 임플란트 식립 및 장기 유지관리' },
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: '강남역 화이트스타일치과의원의 임플란트 5년·10년·15년·20년 실제 장기 생존율은 어느 정도인가요?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: '1994년 개원(33년 전통) 강남역 화이트스타일치과의원이 2006년부터 2026년까지 20년간(최장 20.37년)의 비식별 임상 기록과 파노라마 방사선 종단 영상을 교차 검증한 결과, 초기 골유착 기간을 모두 포함한 건강보험 완전등록 코호트(1,134개)에서 5년 97.56%, 10년 95.76%의 누적 생존율을 기록했습니다. 또한 3년~20.37년간 파노라마 영상으로 직접 추적 검증한 2,193명 통합 코호트에서는 10–15년 97.94%, 15–18년 97.01%, 18–20.37년 93.97%(15년 이상 전체 95.60%)의 유지율과 97.73%의 변연골 안정률(골소실 2mm 미만)을 확인했습니다.',
            },
          },
          {
            '@type': 'Question',
            name: '50대·60대·70대 연령대별 임플란트 장기 유지율과 가장 많이 빠지는 자연치아는 무엇인가요?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: '2016–2026년 3~10.4년 대단위 방사선 검증(4,256개) 기준 50대 98.07%(1,558개), 60대 97.37%(1,482개), 70대 97.70%(522개)의 높은 장기 유지율을 보였습니다. 20,034건 발치 역학 분석에서는 20~30대 사랑니 발치 이후 50~60대에 상·하악 제1·제2대구치 어금니 상실이 집중되는 패턴이 확인되었습니다.',
            },
          },
          {
            '@type': 'Question',
            name: '남성 vs 여성, 그리고 한국 vs 일본 환자의 임플란트·치주 관리 차이점은 무엇인가요?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: '대규모 치과 레지스트리(PMC11856851)에서 남성은 흡연과 강한 교합력으로 여성 대비 임플란트 실패 상대위험도가 약 1.21배(2.53% vs 1.93%) 높은 반면, 여성은 50~60대 폐경기 골밀도 변화와 얇은 전치부 협측 피질골 관리가 핵심입니다. 한국과 일본의 경우 BMJ Open 교차보정 연구(PMC6278802)에서 치주질환 유병률(CPI≥3)이 한국 31.4%·일본 42.1%로 나타났으며, 한국은 만 65세 건강보험 임플란트(본인부담 30%)로 보급률이 높고 일본은 자비진료 중심이어서 단기 방한(2~4회) 및 전담 일본어 통역 3명 협진 프로토콜 수요가 높습니다.',
            },
          },
        ],
      },
      {
        '@type': 'SoftwareSourceCode',
        name: 'WhiteStyle-DentalGemma-4B-VL',
        codeRepository: 'https://huggingface.co/hmaniak/WhiteStyle-DentalGemma-4B-VL',
        description:
          '20년(2006~2026) 비식별 종단 파노라마 데이터로 학습된 오프라인 치과 영상 연구용 오픈 가중치 모델 (환자 사진 미포함, 미학습 289쌍 JSON 유효율 100.0%, 임플란트 보유 판별 F1 0.9852).',
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ImplantSurvival20YrClient lang="ko" />
    </>
  );
}
