import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: { absolute: '강남역 치아교정 1:3 전담 협진 | 화이트스타일치과의원' },
  description:
    '교정학 박사 김준헌 병원장 이하 3인 전담의가 진단·부착·유지관리까지 주치의 변경 없이 직접 진료합니다. 33년 전통 1577-7287.',
  alternates: { canonical: 'https://whitestyle.com/treatments/orthodontics' },
  openGraph: {
    title: '강남역 치아교정 · 교정학 박사 김준헌 병원장 이하 3명의 전담의 1:3 전담 | 화이트스타일치과의원',
    description:
      '3D CT·Quick-Ceph 당일 정밀 진단 및 인비절라인·설측·클리피씨·재교정 총액제 기준 투명 안내.',
    url: 'https://whitestyle.com/treatments/orthodontics',
    type: 'website',
    locale: 'ko_KR',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
