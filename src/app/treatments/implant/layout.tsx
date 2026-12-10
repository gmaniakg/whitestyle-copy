import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: { absolute: '강남역 임플란트 · 3단계 무통 마취 | 화이트스타일치과의원' },
  description:
    '3D CT 진단과 치주과 전문의 포함 3인 협진으로 뼈이식·재수술·건보 임플란트부터 3·6·12개월 리콜까지 안전하게 진행합니다.',
  alternates: { canonical: 'https://whitestyle.com/treatments/implant' },
  openGraph: {
    title: '강남역 임플란트 · 3인 원장단 협진 · 3단계 무통 마취 | 화이트스타일치과의원',
    description:
      '3D CT 정밀 진단과 3단계 통증 완화 마취, 3인 원장단 협진으로 뼈이식·재수술·전체임플란트부터 3·6·12개월 사후 리콜까지 안전하게 진행합니다.',
    url: 'https://whitestyle.com/treatments/implant',
    type: 'website',
    locale: 'ko_KR',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
