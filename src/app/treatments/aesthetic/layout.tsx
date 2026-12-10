import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: { absolute: '강남역 최소삭제 라미네이트·심미보철 | 화이트스타일치과의원' },
  description:
    '자연치아 법랑질 보존을 최우선으로 무삭제 제로쉘·0.1~0.3mm 맞춤 세라믹과 임시 목업 사전 확인·보증 관리를 제공합니다.',
  alternates: { canonical: 'https://whitestyle.com/treatments/aesthetic' },
  openGraph: {
    title: '강남역 무삭제·최소삭제 라미네이트 · 제로쉘 심미보철 | 화이트스타일치과의원',
    description:
      '법랑질 보존 최우선 원칙으로 치아 시림·신경 손상 부담을 줄인 무삭제 제로쉘·0.1~0.2mm 최소삭제 세라믹 및 기존 보철 재시술 안내.',
    url: 'https://whitestyle.com/treatments/aesthetic',
    type: 'website',
    locale: 'ko_KR',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
