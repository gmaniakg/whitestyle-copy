import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: { absolute: '무삭제 제로쉘 라미네이트 재시술 | 화이트스타일치과의원' },
  description:
    '치아 삭제 부담을 줄인 무삭제 제로쉘과 타원 보철 변색·파절 재시술을 치주과 전문의 포함 3인 원장단이 정밀 협진합니다.',
  alternates: { canonical: 'https://whitestyle.com/treatments/aesthetic/zeroshell' },
  openGraph: {
    title: '무삭제 제로쉘 · 최소삭제 라미네이트 재시술 | 강남역 화이트스타일치과',
    description:
      '3D 구강스캔 및 교합 분석으로 시림 없는 법랑질 보존 무삭제·최소삭제 맞춤 라미네이트 및 재시술 진행.',
    url: 'https://whitestyle.com/treatments/aesthetic/zeroshell',
    type: 'website',
    locale: 'ko_KR',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
