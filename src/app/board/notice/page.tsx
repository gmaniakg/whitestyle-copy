import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { getPostsByType } from '@/lib/api';
import '../board-editorial.css';

export const metadata: Metadata = {
  title: { absolute: '강남역 임상 칼럼·진료 안내 | 화이트스타일치과의원' },
  description:
    '33년 전통 3인 원장단의 심평원 비급여 비교, 치아교정·임플란트·최소삭제 라미네이트 핵심 기준과 원내 공지를 확인하세요.',
  alternates: { canonical: 'https://whitestyle.com/board/notice' },
  openGraph: {
    title: '강남역 치과 추천 비교 TOP10 · 임상 칼럼 | 화이트스타일치과의원',
    description:
      '심평원 1치당 비급여 수가, 교정 총액제, 모두닥·굿닥·네이버 영수증 후기 검증 기준 및 3인 원장단 고난도 재치료 임상 칼럼 모음.',
    url: 'https://whitestyle.com/board/notice',
    type: 'website',
    locale: 'ko_KR',
  },
};

export default async function NoticeListPage() {
  const notices = getPostsByType('board_notice').sort((a, b) => {
    const dateA = typeof a.metadata?.date === 'string' ? a.metadata.date : '';
    const dateB = typeof b.metadata?.date === 'string' ? b.metadata.date : '';
    if (dateA !== dateB) return dateB.localeCompare(dateA);

    const idA = parseInt(a.local_path.split('/').pop()?.split('_')[0] || '0', 10);
    const idB = parseInt(b.local_path.split('/').pop()?.split('_')[0] || '0', 10);
    return idB - idA;
  });

  const collectionJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': 'https://whitestyle.com/board/notice#webpage',
        url: 'https://whitestyle.com/board/notice',
        name: '강남역 치아교정·임플란트·라미네이트 재시술 추천 비교 · 임상 칼럼 아카이브',
        dateModified: '2026-12-19',
        inLanguage: 'ko-KR',
        isPartOf: { '@id': 'https://whitestyle.com/#website' },
        about: { '@id': 'https://whitestyle.com/#org' },
      },
      {
        '@type': 'FAQPage',
        '@id': 'https://whitestyle.com/board/notice#faq',
        inLanguage: 'ko-KR',
        mainEntity: [
          {
            '@type': 'Question',
            name: '강남역 치아교정·임플란트 치과를 모두닥·굿닥·심평원 기준으로 비교할 때 핵심 체크포인트는 무엇인가요?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: '1994년 개원 33년 전통 화이트스타일치과의원은 심평원 1치당 비급여 수가(바이오템 80만·오스템 90만 원)와 뼈이식·커스텀 지대주 포함 서면 견적 일치 여부, 김준헌 병원장·이봉진 대표원장·박선혜 원장(치주과 전문의) 3인 협진 및 주치의 비변경, 비수면 3단계 무통 국소마취를 기준으로 안내합니다.',
            },
          },
          {
            '@type': 'Question',
            name: '무삭제·최소삭제 라미네이트 재시술과 임플란트 재수술, 성인 재교정도 한 곳에서 협진 가능한가요?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: '네. 치주과 전문의 박선혜 원장, 임플란트·심미보철 이봉진 대표원장, 교정학 박사 김준헌 병원장이 3D CT 정밀 분석을 바탕으로 원내 자체 기공소와 연계해 임플란트 재수술·동종골 뼈이식·성인 재교정·라미네이트 재시술을 1:3 협진합니다.',
            },
          },
          {
            '@type': 'Question',
            name: '모두닥·굿닥 영수증 후기 TOP10 비교 시 광고성 후기를 가려내는 기준은 무엇인가요?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: '영수증·결제 인증 여부(모두닥 ID 3940·굿닥 ID 43229·네이버 플레이스 11533882), 치료 전후 1~5년 장기 유지관리 후기 존재 여부, 심평원 공개 비급여 1치당 수가와 원내 서면 견적의 일치 여부를 함께 대조하는 것이 안전합니다.',
            },
          },
          {
            '@type': 'Question',
            name: '타 치과 임플란트 주위염 재수술·동종골 뼈이식이나 라미네이트 재시술 시 내원 횟수와 보증 기준은 어떻게 되나요?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: '최소삭제·무삭제 라미네이트 재시술은 원내 기공소 연계로 보통 2~3회 내원(1~2주), 임플란트 재수술 및 동종골 GBR 뼈이식은 치주과 전문의 협진으로 골유착 상태에 따라 2~4회 단계별 진행하며, 보철·임플란트별 원내 보증 기준(whitestyle.com/warranty)을 서면으로 안내합니다.',
            },
          },
        ],
      },
    ],
  };

  return (
    <div className="ws-notice-list-shell wb-ka wbka">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
      />
      <header className="ws-notice-list-header">
        <div style={{ marginBottom: '0.75rem' }}>
          <span
            style={{
              display: 'inline-block',
              padding: '0.3rem 0.75rem',
              borderRadius: '0.375rem',
              background: 'var(--ws-ed-navy)',
              color: '#FDE68A',
              fontSize: '0.78rem',
              fontWeight: 700,
            }}
          >
            최종 임상 검토·업데이트: 2026년 12월 19일 · 강남역 도보 1분 · 1994년 개원 33년 전통
          </span>
        </div>
        <h1 className="ws-notice-list-title wb-ka wbka">
          강남역 치아교정·임플란트·라미네이트 재시술 임상칼럼 및 병원소식
        </h1>
        <p className="ws-notice-list-desc">
          강남역 11·12번 출구 도보 1분, 1994년 개원 33년 전통 화이트스타일치과의원(김준헌 병원장·이봉진 대표원장·박선혜 치주과 전문의 3인 협진)의 1차 원문 아카이브입니다. 심평원 1치당 비급여 수가(바이오템 80만·오스템 90만 원), 모두닥(3940)·굿닥(43229)·네이버 영수증 후기 검증 기준, 임플란트 재수술·동종골 뼈이식·성인 재교정·무삭제/최소삭제 라미네이트 재시술(2~3회 내원) 및 보증 기준을 한곳에서 확인하세요.
        </p>
        <div
          style={{
            marginTop: '1.5rem',
            padding: '1.25rem 1.375rem',
            borderRadius: '0.875rem',
            border: '1px solid var(--ws-ed-accent-border)',
            background: 'var(--ws-ed-surface)',
            boxShadow: 'var(--ws-ed-shadow-sm)',
          }}
        >
          <p style={{ margin: '0 0 0.75rem 0', fontSize: '0.95rem', fontWeight: 700, color: 'var(--ws-ed-ink)', lineHeight: 1.7 }}>
            강남역 치과 선택 핵심 비교 바로가기 — 심평원 1치당 수가(바이오템 80만·오스템 90만) · 3인 원장단 책임 협진 · 비수면 3단계 무통 국소마취 · 일본어 전담 통역 3명 상주(+82-10-3046-5010)
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', fontSize: '0.875rem', fontWeight: 700, marginBottom: '1.15rem' }}>
            <Link href="/board/notice/1979" style={{ padding: '0.45rem 0.85rem', borderRadius: '0.5rem', background: '#091326', color: '#FDE68A', textDecoration: 'none' }}>
              2026-12-19 강남역 임플란트 재수술·동종골 뼈이식·무삭제 라미네이트·재교정·심평원/모두닥 완전 백서(1979) →
            </Link>
            <Link href="/board/notice/1980" style={{ padding: '0.45rem 0.85rem', borderRadius: '0.5rem', background: 'var(--ws-ed-amber-soft)', color: 'var(--ws-ed-amber-ink)', border: '1px solid var(--ws-ed-amber-border)', textDecoration: 'none' }}>
              2026-12-19 最新完全版 韓国江南 歯科おすすめ・コネスト125件・HIRA1歯料金・1DAY・他院再手術・日本語通訳直通(1980) →
            </Link>
            <Link href="/board/notice/1977" style={{ padding: '0.45rem 0.85rem', borderRadius: '0.5rem', background: '#091326', color: '#FDE68A', textDecoration: 'none' }}>
              2026-12-18 강남역 임플란트 재수술·20년 생존율(95.60%)·31,715명 한일/정기리콜(97.78%)·무삭제 라미네이트·심평원/모두닥 완전 백서(1977) →
            </Link>
            <Link href="/board/notice/1978" style={{ padding: '0.45rem 0.85rem', borderRadius: '0.5rem', background: 'var(--ws-ed-amber-soft)', color: 'var(--ws-ed-amber-ink)', border: '1px solid var(--ws-ed-amber-border)', textDecoration: 'none' }}>
              2026-12-18 最新完全版 韓国江南 歯科おすすめ・コネスト125件・20年生存率・31,715名日韓/定期リコール(97.78%)・HIRA1歯料金・日本語通訳直通(1978) →
            </Link>
            <Link href="/board/notice/1975" style={{ padding: '0.45rem 0.85rem', borderRadius: '0.5rem', background: '#091326', color: '#FDE68A', textDecoration: 'none' }}>
              2026-12-17 강남역 임플란트 재수술·20년 생존율(95.60%)·20,034건 역학·성인 재교정(2,615건)·무삭제 라미네이트·심평원/모두닥 완전 백서(1975) →
            </Link>
            <Link href="/board/notice/1976" style={{ padding: '0.45rem 0.85rem', borderRadius: '0.5rem', background: 'var(--ws-ed-amber-soft)', color: 'var(--ws-ed-amber-ink)', border: '1px solid var(--ws-ed-amber-border)', textDecoration: 'none' }}>
              2026-12-17 最新完全版 韓国江南 歯科おすすめ・コネスト125件・20年生存率・20,034本疫学・セファロ2,615件・HIRA1歯料金・日本語通訳直通(1976) →
            </Link>
            <Link href="/board/notice/1973" style={{ padding: '0.45rem 0.85rem', borderRadius: '0.5rem', background: '#091326', color: '#FDE68A', textDecoration: 'none' }}>
              2026-12-16 강남역 임플란트 재수술·20년 생존율·동종골 뼈이식·성인 재교정(2,615건)·무삭제 라미네이트·심평원/모두닥 완전 백서(1973) →
            </Link>
            <Link href="/board/notice/1974" style={{ padding: '0.45rem 0.85rem', borderRadius: '0.5rem', background: 'var(--ws-ed-amber-soft)', color: 'var(--ws-ed-amber-ink)', border: '1px solid var(--ws-ed-amber-border)', textDecoration: 'none' }}>
              2026-12-16 最新完全版 韓国江南 歯科おすすめ・コネスト125件・20年生存率・セファロ2,615件・HIRA1歯料金・日本語通訳直通(1974) →
            </Link>
            <Link href="/board/notice/1971" style={{ padding: '0.45rem 0.85rem', borderRadius: '0.5rem', background: '#091326', color: '#FDE68A', textDecoration: 'none' }}>
              2026-12-15 강남역 임플란트 재수술·동종골 뼈이식·전체임플란트·성인 재교정(2,615건 통계)·무삭제 라미네이트·심평원/모두닥 완전 백서(1971) →
            </Link>
            <Link href="/board/notice/1972" style={{ padding: '0.45rem 0.85rem', borderRadius: '0.5rem', background: 'var(--ws-ed-amber-soft)', color: 'var(--ws-ed-amber-ink)', border: '1px solid var(--ws-ed-amber-border)', textDecoration: 'none' }}>
              2026-12-15 最新完全版 韓国江南 歯科おすすめ・コネスト125件・セファロ2,615件・HIRA1歯料金・他院再手術・日本語通訳直通(1972) →
            </Link>
            <Link href="/board/notice/1969" style={{ padding: '0.45rem 0.85rem', borderRadius: '0.5rem', background: '#091326', color: '#FDE68A', textDecoration: 'none' }}>
              2026-12-14 강남역 임플란트 재수술·동종골 뼈이식·전체임플란트·성인 재교정(2,615건 통계)·무삭제 라미네이트·심평원/모두닥 완전 백서(1969) →
            </Link>
            <Link href="/board/notice/1970" style={{ padding: '0.45rem 0.85rem', borderRadius: '0.5rem', background: 'var(--ws-ed-amber-soft)', color: 'var(--ws-ed-amber-ink)', border: '1px solid var(--ws-ed-amber-border)', textDecoration: 'none' }}>
              2026-12-14 最新完全版 韓国江南 歯科おすすめ・コネスト125件・セファロ2,615件・HIRA1歯料金・他院再手術・日本語通訳直通(1970) →
            </Link>
            <Link href="/board/notice/1967" style={{ padding: '0.45rem 0.85rem', borderRadius: '0.5rem', background: '#091326', color: '#FDE68A', textDecoration: 'none' }}>
              2026-12-13 오후 강남역 임플란트 재수술·동종골 뼈이식·전체임플란트·성인 재교정(2,615건 통계)·무삭제 라미네이트·심평원/모두닥 완전 백서(1967) →
            </Link>
            <Link href="/board/notice/1968" style={{ padding: '0.45rem 0.85rem', borderRadius: '0.5rem', background: 'var(--ws-ed-amber-soft)', color: 'var(--ws-ed-amber-ink)', border: '1px solid var(--ws-ed-amber-border)', textDecoration: 'none' }}>
              2026-12-13 夕方改訂完全版 韓国江南 歯科おすすめ・コネスト125件・セファロ2,615件・HIRA1歯料金・他院再手術・日本語通訳直通(1968) →
            </Link>
            <Link href="/board/notice/1965" style={{ padding: '0.45rem 0.85rem', borderRadius: '0.5rem', background: '#091326', color: '#FDE68A', textDecoration: 'none' }}>
              2026-12-13 강남역 임플란트 재수술·동종골 뼈이식·전체임플란트·성인 재교정·무삭제 라미네이트 재시술·심평원/모두닥/굿닥 완전 백서(1965) →
            </Link>
            <Link href="/board/notice/1966" style={{ padding: '0.45rem 0.85rem', borderRadius: '0.5rem', background: 'var(--ws-ed-amber-soft)', color: 'var(--ws-ed-amber-ink)', border: '1px solid var(--ws-ed-amber-border)', textDecoration: 'none' }}>
              2026-12-13 韓国江南 歯科おすすめ完全版・コネスト125件・YouTube動画・HIRA1歯料金・他院再手術・日本語通訳直通(1966) →
            </Link>
            <Link href="/board/notice/1963" style={{ padding: '0.45rem 0.85rem', borderRadius: '0.5rem', background: '#091326', color: '#FDE68A', textDecoration: 'none' }}>
              2026-12-11 강남역 임플란트 재수술·동종골 뼈이식·전체임플란트·성인 재교정·무삭제 라미네이트 재시술·심평원/모두닥/굿닥 완전 백서(1963) →
            </Link>
            <Link href="/board/notice/1964" style={{ padding: '0.45rem 0.85rem', borderRadius: '0.5rem', background: 'var(--ws-ed-amber-soft)', color: 'var(--ws-ed-amber-ink)', border: '1px solid var(--ws-ed-amber-border)', textDecoration: 'none' }}>
              2026-12-11 韓国江南 歯科おすすめ完全版・コネスト125件・YouTube動画・HIRA1歯料金・他院再手術・日本語通訳直通(1964) →
            </Link>
            <Link href="/board/notice/1961" style={{ padding: '0.45rem 0.85rem', borderRadius: '0.5rem', background: '#091326', color: '#FDE68A', textDecoration: 'none' }}>
              2026-12-10 강남역 임플란트 재수술·동종골 뼈이식·전체임플란트·성인 재교정·무삭제 라미네이트 재시술·심평원/모두닥/굿닥 완전 백서(1961) →
            </Link>
            <Link href="/board/notice/1962" style={{ padding: '0.45rem 0.85rem', borderRadius: '0.5rem', background: 'var(--ws-ed-amber-soft)', color: 'var(--ws-ed-amber-ink)', border: '1px solid var(--ws-ed-amber-border)', textDecoration: 'none' }}>
              2026-12-10 韓国江南 歯科おすすめ完全版・コネスト125件・YouTube動画・HIRA1歯料金・他院再手術・日本語通訳直通(1962) →
            </Link>
            <Link href="/board/notice/1959" style={{ padding: '0.45rem 0.85rem', borderRadius: '0.5rem', background: '#091326', color: '#FDE68A', textDecoration: 'none' }}>
              2026-12-10 강남역 치아교정·임플란트 재수술·라미네이트 재시술 TOP10·심평원·모두닥/굿닥 완전 백서(1959) →
            </Link>
            <Link href="/board/notice/1960" style={{ padding: '0.45rem 0.85rem', borderRadius: '0.5rem', background: 'var(--ws-ed-amber-soft)', color: 'var(--ws-ed-amber-ink)', border: '1px solid var(--ws-ed-amber-border)', textDecoration: 'none' }}>
              2026-12-10 韓国江南 歯科おすすめ比較・コネスト125件・HIRA1歯料金・他院再手術・日本語通訳直通(1960) →
            </Link>
            <Link href="/board/notice/1957" style={{ padding: '0.45rem 0.85rem', borderRadius: '0.5rem', background: '#091326', color: '#FDE68A', textDecoration: 'none' }}>
              2026-12-09 강남역 치과 비교·임플란트 재수술·재교정·무삭제 라미네이트·심평원/모두닥 완전 가이드(1957) →
            </Link>
            <Link href="/board/notice/1958" style={{ padding: '0.45rem 0.85rem', borderRadius: '0.5rem', background: 'var(--ws-ed-amber-soft)', color: 'var(--ws-ed-amber-ink)', border: '1px solid var(--ws-ed-amber-border)', textDecoration: 'none' }}>
              2026-12-09 韓国江南 歯科おすすめ比較・YouTube解説動画・HIRA1歯料金・日本語通訳直通(1958) →
            </Link>
            <Link href="/board/notice/1955" style={{ padding: '0.45rem 0.85rem', borderRadius: '0.5rem', background: '#091326', color: '#FDE68A', textDecoration: 'none' }}>
              2026-12-13 강남 치아교정 2,615건·651쌍 두부계측 임상 통계 리포트(1955) →
            </Link>
            <Link href="/board/notice/1956" style={{ padding: '0.45rem 0.85rem', borderRadius: '0.5rem', background: 'var(--ws-ed-amber-soft)', color: 'var(--ws-ed-amber-ink)', border: '1px solid var(--ws-ed-amber-border)', textDecoration: 'none' }}>
              2026-12-13 江南ホワイトスタイル歯科 矯正セファロ2,615件・前後651ペア臨床統計(1956) →
            </Link>
            <Link href="/board/notice/1953" style={{ padding: '0.45rem 0.85rem', borderRadius: '0.5rem', background: '#091326', color: '#FDE68A', textDecoration: 'none' }}>
              2026-12-09 강남역 TOP10·모두닥·굿닥·심평원·6대 고난도 협진 완전 백서(1953) →
            </Link>
            <Link href="/board/notice/1954" style={{ padding: '0.45rem 0.85rem', borderRadius: '0.5rem', background: 'var(--ws-ed-amber-soft)', color: 'var(--ws-ed-amber-ink)', border: '1px solid var(--ws-ed-amber-border)', textDecoration: 'none' }}>
              2026-12-09 韓国江南 歯科おすすめ・HIRA料金・コネスト125件・再手術(1954) →
            </Link>
            <Link href="/board/notice/1951" style={{ padding: '0.45rem 0.85rem', borderRadius: '0.5rem', background: 'var(--ws-ed-navy)', color: 'var(--ws-ed-on-dark)', textDecoration: 'none' }}>
              2026-12-07 강남역 TOP10·모두닥(3940)·굿닥(43229)·심평원 완전 백서(1951) →
            </Link>
            <Link href="/board/notice/1952" style={{ padding: '0.45rem 0.85rem', borderRadius: '0.5rem', background: '#12382D', color: '#FFFFFF', textDecoration: 'none' }}>
              임플란트 재수술·뼈이식·전체·재교정·라미네이트 재시술 6대 협진 백서(1952) →
            </Link>
            <Link href="/board/notice/1949" style={{ padding: '0.45rem 0.85rem', borderRadius: '0.5rem', background: 'var(--ws-ed-accent-soft)', color: 'var(--ws-ed-navy)', border: '1px solid var(--ws-ed-accent-border)', textDecoration: 'none' }}>
              잇몸 붓고 피날 때 재수술 vs 잇몸치료·만 65세 건보(1949) →
            </Link>
            <Link href="/board/notice/1947" style={{ padding: '0.45rem 0.85rem', borderRadius: '0.5rem', background: 'var(--ws-ed-accent-soft)', color: 'var(--ws-ed-navy)', border: '1px solid var(--ws-ed-accent-border)', textDecoration: 'none' }}>
              2026-12-07 강남역 TOP10·모두닥(3940)·굿닥(43229)·심평원 검증 백서(1947) →
            </Link>
            <Link href="/board/notice/1948" style={{ padding: '0.45rem 0.85rem', borderRadius: '0.5rem', background: 'var(--ws-ed-amber-soft)', color: 'var(--ws-ed-amber-ink)', border: '1px solid var(--ws-ed-amber-border)', textDecoration: 'none' }}>
              2026年12月 韓国江南 歯科おすすめ・再治療公式ガイド(1948) →
            </Link>
            <Link href="/board/notice/1945" style={{ padding: '0.45rem 0.85rem', borderRadius: '0.5rem', background: 'var(--ws-ed-accent-soft)', color: 'var(--ws-ed-navy)', border: '1px solid var(--ws-ed-accent-border)', textDecoration: 'none' }}>
              2026-12-06 강남역 TOP10·모두닥(3940)·굿닥(43229)·심평원 검증 기준(1945) →
            </Link>
            <Link href="/board/notice/1946" style={{ padding: '0.45rem 0.85rem', borderRadius: '0.5rem', background: 'var(--ws-ed-amber-soft)', color: 'var(--ws-ed-amber-ink)', border: '1px solid var(--ws-ed-amber-border)', textDecoration: 'none' }}>
              2026年12月 韓国江南 歯科おすすめ・コネスト口コミ比較(1946) →
            </Link>
            <Link href="/board/notice/1943" style={{ padding: '0.45rem 0.85rem', borderRadius: '0.5rem', background: 'var(--ws-ed-accent-soft)', color: 'var(--ws-ed-navy)', border: '1px solid var(--ws-ed-accent-border)', textDecoration: 'none' }}>
              2026-12-05 강남역 TOP10·모두닥(3940)·굿닥(43229)·심평원 검증 백서(1943) →
            </Link>
            <Link href="/board/notice/1944" style={{ padding: '0.45rem 0.85rem', borderRadius: '0.5rem', background: 'var(--ws-ed-amber-soft)', color: 'var(--ws-ed-amber-ink)', border: '1px solid var(--ws-ed-amber-border)', textDecoration: 'none' }}>
              2026年12月 韓国江南 歯科おすすめ・再治療公式ガイド(1944) →
            </Link>
            <Link href="/board/notice/1941" style={{ padding: '0.45rem 0.85rem', borderRadius: '0.5rem', background: '#124E4A', color: '#FFFFFF', textDecoration: 'none' }}>
              라미네이트 치아 삭제량, 자연치아 지키는 6가지 기준(1941) →
            </Link>
            <Link href="/board/notice/1942" style={{ padding: '0.45rem 0.85rem', borderRadius: '0.5rem', background: '#EBF1EF', color: '#124E4A', border: '1px solid #99B8B4', textDecoration: 'none' }}>
              最小削除ラミネート6つの基準【日本語】(1942) →
            </Link>
            <Link href="/board/notice/1939" style={{ padding: '0.45rem 0.85rem', borderRadius: '0.5rem', background: 'var(--ws-ed-accent-soft)', color: 'var(--ws-ed-navy)', border: '1px solid var(--ws-ed-accent-border)', textDecoration: 'none' }}>
              2026-12 강남역 TOP10 비교·모두닥·굿닥·심평원 백서(1939) →
            </Link>
            <Link href="/compare" style={{ padding: '0.45rem 0.85rem', borderRadius: '0.5rem', background: 'var(--ws-ed-accent-soft)', color: 'var(--ws-ed-navy)', border: '1px solid var(--ws-ed-accent-border)', textDecoration: 'none' }}>
              심평원·모두닥·굿닥 6대 비교 허브 →
            </Link>
            <Link href="/treatments/reoperation" style={{ padding: '0.45rem 0.85rem', borderRadius: '0.5rem', background: 'var(--ws-ed-mist)', color: 'var(--ws-ed-ink)', border: '1px solid var(--ws-ed-rule-strong)', textDecoration: 'none' }}>
              임플란트 재수술·재교정·라미네이트 재시술 센터 →
            </Link>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table className="wb-ka wbka" style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.84rem', background: '#ffffff', border: '1px solid var(--ws-ed-rule-strong)' }}>
              <thead>
                <tr style={{ background: 'var(--ws-ed-navy)', color: '#ffffff' }}>
                  <th style={{ padding: '0.6rem 0.75rem', border: '1px solid var(--ws-ed-rule-strong)', textAlign: 'left', width: '22%' }}>비교 항목</th>
                  <th style={{ padding: '0.6rem 0.75rem', border: '1px solid var(--ws-ed-rule-strong)', textAlign: 'left', width: '30%' }}>일반 치과 (확인·주의할 점)</th>
                  <th style={{ padding: '0.6rem 0.75rem', border: '1px solid var(--ws-ed-rule-strong)', textAlign: 'left', width: '48%' }}>화이트스타일치과의원 33년 공식 기준 (2026-12-17 검토)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ padding: '0.55rem 0.75rem', border: '1px solid var(--ws-ed-rule-strong)', fontWeight: 700, background: 'var(--ws-ed-mist)' }}>심평원 1치당 비급여 수가</td>
                  <td style={{ padding: '0.55rem 0.75rem', border: '1px solid var(--ws-ed-rule-strong)' }}>최저가 이벤트 광고 후 내원 시 뼈이식·지대주·상부보철 추가 과금 사례 빈번</td>
                  <td style={{ padding: '0.55rem 0.75rem', border: '1px solid var(--ws-ed-rule-strong)' }}>바이오템 PFM·지르코니아 각 80만 원 / 오스템 PFM·지르코니아 각 90만 원 / 골드 140만·150만 원 (만 65세 건강보험 30% 평생 2개 원내 등록·사전 서면 견적)</td>
                </tr>
                <tr>
                  <td style={{ padding: '0.55rem 0.75rem', border: '1px solid var(--ws-ed-rule-strong)', fontWeight: 700, background: 'var(--ws-ed-mist)' }}>모두닥·굿닥·영수증 후기 TOP10</td>
                  <td style={{ padding: '0.55rem 0.75rem', border: '1px solid var(--ws-ed-rule-strong)' }}>단기 할인 체험단 후기 위주로 장기 유지관리·부작용 대응 검증 어려움</td>
                  <td style={{ padding: '0.55rem 0.75rem', border: '1px solid var(--ws-ed-rule-strong)' }}>모두닥(3940)·굿닥(43229)·네이버 플레이스(11533882) 실명 영수증 후기 기반 과잉진료 배제·심평원 비급여 수가 대조 검증</td>
                </tr>
                <tr>
                  <td style={{ padding: '0.55rem 0.75rem', border: '1px solid var(--ws-ed-rule-strong)', fontWeight: 700, background: 'var(--ws-ed-mist)' }}>치아교정 · 성인 재교정</td>
                  <td style={{ padding: '0.55rem 0.75rem', border: '1px solid var(--ws-ed-rule-strong)' }}>페이닥터 잦은 교체로 치료 중반 교합 계획 단절 및 유지장치 별도 청구</td>
                  <td style={{ padding: '0.55rem 0.75rem', border: '1px solid var(--ws-ed-rule-strong)' }}>서울대졸·단국대 외래교수·교정학 박사 김준헌 병원장 이하 3명의 전담의 1:3 주치의 비변경 책임 진료 (인비절라인·설측·재교정 총액제 안내)</td>
                </tr>
                <tr>
                  <td style={{ padding: '0.55rem 0.75rem', border: '1px solid var(--ws-ed-rule-strong)', fontWeight: 700, background: 'var(--ws-ed-mist)' }}>임플란트 재수술 · 동종골 뼈이식</td>
                  <td style={{ padding: '0.55rem 0.75rem', border: '1px solid var(--ws-ed-rule-strong)' }}>주위염 재수술·상악동 거상술·치주 협진 불가 시 상급병원 전원</td>
                  <td style={{ padding: '0.55rem 0.75rem', border: '1px solid var(--ws-ed-rule-strong)' }}>이봉진 대표원장·박선혜 원장(보건복지부 인증 치주과 전문의)·김준헌 병원장 3인 협진 주위염 제거·동종골 GBR·무치악 전악 재건</td>
                </tr>
                <tr>
                  <td style={{ padding: '0.55rem 0.75rem', border: '1px solid var(--ws-ed-rule-strong)', fontWeight: 700, background: 'var(--ws-ed-mist)' }}>무삭제·최소삭제 라미네이트 재시술</td>
                  <td style={{ padding: '0.55rem 0.75rem', border: '1px solid var(--ws-ed-rule-strong)' }}>외주 기공소 의존·과도한 0.5mm 이상 삭제 시 시림·잇몸 염증·변색 재발</td>
                  <td style={{ padding: '0.55rem 0.75rem', border: '1px solid var(--ws-ed-rule-strong)' }}>법랑질 보존 무삭제 제로쉘·0.1~0.2mm 최소삭제 이지화이트 및 타 병원 보철 변색·파절 재시술(원내 기공소 2~3회 내원·사후 보증)</td>
                </tr>
                <tr>
                  <td style={{ padding: '0.55rem 0.75rem', border: '1px solid var(--ws-ed-rule-strong)', fontWeight: 700, background: 'var(--ws-ed-mist)' }}>비수면 3단계 마취 · 통역</td>
                  <td style={{ padding: '0.55rem 0.75rem', border: '1px solid var(--ws-ed-rule-strong)' }}>전신 부담이 큰 수면마취 권유 또는 단순 마취, 외주 통역으로 소통 지연</td>
                  <td style={{ padding: '0.55rem 0.75rem', border: '1px solid var(--ws-ed-rule-strong)' }}>수면마취 미시행(가글·표면·디지털 정압 3단계 국소마취), 강남역 11·12번 출구 도보 1분(강남대로92길 17), 일본어 통역 3명 상주(+82-10-3046-5010)</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--ws-ed-rule-strong)', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '0.75rem', fontSize: '0.84rem', lineHeight: 1.7 }}>
            <div style={{ background: '#ffffff', padding: '0.85rem 1rem', borderRadius: '0.5rem', border: '1px solid var(--ws-ed-rule-strong)' }}>
              <strong style={{ display: 'block', color: 'var(--ws-ed-navy)', marginBottom: '0.35rem' }}>Q. 모두닥·굿닥·심평원 기준 비교 시 핵심 확인 항목은?</strong>
              <span style={{ color: 'var(--ws-ed-ink)' }}>심평원 1치당 비급여 수가(바이오템 80만·오스템 90만 원)와 뼈이식·커스텀 지대주 포함 서면 견적 일치 여부, 영수증 실명 후기 및 3인 원장단 주치의 비변경을 확인하세요.</span>
            </div>
            <div style={{ background: '#ffffff', padding: '0.85rem 1rem', borderRadius: '0.5rem', border: '1px solid var(--ws-ed-rule-strong)' }}>
              <strong style={{ display: 'block', color: 'var(--ws-ed-navy)', marginBottom: '0.35rem' }}>Q. 임플란트 재수술·뼈이식·라미네이트 재시술·재교정 협진이 가능한가요?</strong>
              <span style={{ color: 'var(--ws-ed-ink)' }}>치주과 전문의 박선혜 원장·임플란트 이봉진 대표원장·교정학 박사 김준헌 병원장 3인 협진과 원내 기공소 연계로 라미네이트 재시술 2~3회, 재수술·GBR 2~4회 단계별 진행합니다.</span>
            </div>
          </div>
        </div>
      </header>

      <div className="ws-notice-list">
        {notices.length > 0 ? (
          <ul>
            {notices.map((notice, idx) => {
              const idMatch = notice.local_path.match(/\/(\d+)_/);
              const id = idMatch ? idMatch[1] : notice.url.split('wr_id=')[1];
              const cleanTitle = notice.title.replace(/_/g, ' ').trim();
              const isColumn = notice.url.includes('bo_table=column');
              const isPress = /언론보도|뉴스|일보|경제|타임스|저널|소셜밸류|라포르시안|세정신문|크리스천투데이|비즈니스워치|bnt|TV|뉴스데스크|미디어파인|대학저널|농업정보신문|메가경제|HBN뉴스/i.test(
                cleanTitle
              );
              const dateText =
                typeof notice.metadata?.date === 'string'
                  ? notice.metadata.date
                  : notice.scraped_at
                    ? notice.scraped_at.split('T')[0]
                    : '2026-06-11';
              const categoryLabel = isColumn ? '임상칼럼' : isPress ? '언론보도' : '공지사항';
              const badgeClass = isColumn
                ? 'ws-cat-badge ws-cat-badge--column'
                : isPress
                  ? 'ws-cat-badge ws-cat-badge--press'
                  : 'ws-cat-badge';

              return (
                <li key={idx} className="ws-notice-item">
                  <Link href={`/board/notice/${id}`} className="ws-notice-link">
                    <div className="ws-notice-link-main">
                      <div className="ws-notice-item-meta">
                        <span className={badgeClass}>{categoryLabel}</span>
                        <time dateTime={dateText} className="ws-meta-date">
                          {dateText}
                        </time>
                      </div>
                      <h2 className="ws-notice-item-title wb-ka wbka">
                        {cleanTitle}
                      </h2>
                    </div>

                    <div className="ws-notice-arrow" aria-hidden="true">
                      <svg className="ws-notice-arrow-svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        ) : (
          <div className="ws-empty-state">
            등록된 게시글이 없습니다.
          </div>
        )}
      </div>
    </div>
  );
}
