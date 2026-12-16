'use client';

import React, { useState } from 'react';
import ClinicalSummarySection from '@/components/ClinicalSummarySection';

export default function Page() {
  const [simVersion, setSimVersion] = useState<'v4' | 'v2'>('v4');
  const simSrc = simVersion === 'v2' ? '/ortho-studio/v2.html' : '/ortho-studio/index.html';

  return (
    <div className="w-full min-h-screen bg-[#f8fafc]">
      <ClinicalSummarySection
        categoryBadge="교정과 박사 직접 진료 · 치아교정"
        title="강남역 화이트스타일치과 1:3 책임 치아교정"
        leadSentence="강남역 화이트스타일치과의원 치아교정은 1994년 개원(33년 전통) 이래 서울대졸, 단국대 외래교수, 교정학 박사 김준헌 병원장 이하 3명의 전담의가 정밀 진단부터 장치 부착, 사후 유지관리까지 1:3으로 직접 책임 진료합니다."
        summaryBullets={[
          '서울대졸 · 단국대 외래교수 · 교정학 박사 김준헌 병원장 이하 3명의 전담의가 처음부터 끝까지 주치의 변경 없이 진행하는 1:3 책임 교정 진료.',
          '3D CT 골격 정밀 분석과 교합 시뮬레이션을 통한 비발치/발치 정밀 판단 및 예상 기간·비용 투명 고지.',
          '투명교정(인비절라인)·클리피씨·세라믹·부분교정 등 증상별 맞춤 장치 설계와 교정 후 장기 유지관리 시스템 운영.',
        ]}
        comparisonTitle="치아교정 진료 방식 비교 안내"
        comparisonRows={[
          {
            item: '담당 의료진 (3인 원장단 협진)',
            whitestyle: '김준헌 병원장(교정학 박사) 이하 3명의 전담의 상담·진단·장치조절·고난도 재교정·완료까지 주치의 변경 없는 1:3 책임 진료 (치주·보철 협진 연계)',
            general: '상담 실장 주도 또는 중간 담당 의사 교체 가능성 존재',
          },
          {
            item: '원데이 · 당일 3D 정밀 진단',
            whitestyle: '3D CT · Quick-Ceph · 구강스캔 당일 정밀 진단으로 안모·턱관절·치근 상태 및 비발치/재교정 가능 여부 즉시 안내',
            general: '기본 X-ray 중심의 획일적 교정 계획 수립',
          },
          {
            item: '예상 치료 기간 & 3단계 통증 완화',
            whitestyle: '부분교정 약 3~6개월 / 전체교정 평균 1년 6개월~2년 내외 (장치 압박·발치·스크류 시 3단계 통증 완화 시스템 적용)',
            general: '내원 지연 시 전체 기간 및 통증 관리 기준 상이',
          },
          {
            item: '신평원 비급여 준수 · 정품 보증 & 리콜',
            whitestyle: '건강보험심사평가원(신평원) 비급여 기준 준수, 정품 인증 장치 사용 및 완료 후 3·6·12개월 정기 교합·치주 검진 리콜',
            general: '장치 제거 후 단기 확인 위주',
          },
          {
            item: '일본어 전담 통역 지원',
            whitestyle: '일본어 전담 통역 코디네이터 3명 상시 상주 (일본어 통역 직통 +82-10-3046-5010 · LINE ID: whitestyle1 · 해외 사후 상담 지원)',
            general: '다국어 전담 인력 부재 또는 외부 통역 대동 필요',
          },
          {
            item: '진료시간 (주말 · 휴진 안내)',
            whitestyle: '월·화·수·금 10:00~19:00 (점심 13:00~14:00) / 토요일 10:00~14:00 (점심없이 진료) · 목·일·공휴일 휴진',
            general: '지점·요일별 진료 시간 상이',
          },
        ]}
        faqs={[
          {
            question: '치아교정 치료 기간은 보통 얼마나 걸리나요?',
            answer: '부분교정은 약 3~6개월, 전체교정은 개인의 치아 배열과 골격 상태에 따라 평균 1년 6개월에서 2년 정도 소요됩니다. 내원 당일 3D CT·Quick-Ceph 정밀 진단 후 예상 기간과 내원 주기를 투명하게 안내해 드립니다.',
          },
          {
            question: '중간에 담당 선생님이 바뀌지 않고 끝까지 진료받을 수 있나요?',
            answer: '네, 화이트스타일치과는 1994년 개원 이래 33년간 강남역 한 자리에서 진료해 왔으며, 김준헌 병원장(교정학 박사)이 첫 진단부터 완료 및 3·6·12개월 정기 유지관리까지 주치의 변경 없이 직접 책임집니다.',
          },
          {
            question: '타 치과 교정 후 재발이나 옥니·교합 이상으로 인한 고난도 재교정도 가능한가요?',
            answer: '네, 가능합니다. 기존 교정 후 재발, 유지장치 탈락, 블랙트라이앵글이나 개방교합·옥니가 발생한 재교정 환자의 경우 치근 흡수와 치주 상태를 3D CT로 먼저 확인한 뒤 박선혜 원장(치주과 전문의)과 협진하여 안전한 재교정 계획을 수립합니다.',
          },
          {
            question: '앞니가 벌어졌거나 살짝 틀어졌는데 부분교정과 휘니쉬 라미네이트 중 어떤 기준으로 선택하나요?',
            answer: '치아 자체의 모양과 색상이 건강하고 틈이나 회전만 있는 경우에는 치아 삭제 없이 3~6개월 앞니 부분교정으로 자연스럽게 모으는 것이 원칙적으로 유리합니다. 반대로 왜소치·심한 변색·치아 끝 파절이 동반된 경우에는 김준헌 병원장(교정학 박사)·이봉진 대표원장·박선혜 원장 협진을 통해 휘니쉬(Whinish) 무삭제·최소삭제 세라믹 라미네이트 또는 단기 부분교정 후 최소 보철 중 가장 보존적인 방법을 안내해 드립니다.',
          },
          {
            question: '강남역 치아교정 비용에 정밀진단비·월치료비·유지장치가 포함되나요?',
            answer: '화이트스타일치과의원은 건강보험심사평가원(심평원) 비급여 고지 기준을 준수하며, 3D CT·Quick-Ceph 정밀진단 후 장치 종류(클리피씨·세라믹·인비절라인 투명교정·부분교정)별 예상 총 비용과 진단비·월 조정비·유지장치 포함 범위를 치료 시작 전 서면으로 투명하게 안내해 드립니다.',
          },
          {
            question: '성인 돌출입·비발치 교정과 투명교정(인비절라인)·클리피씨는 어떤 데이터 기준으로 결정하나요?',
            answer: '1994년 개원 이래 축적한 원내 2,615건 측면 두부계측 및 651쌍 전후 임상 통계 데이터(성인 비율 83.5%)를 토대로, 3D CT 치조골 두께·치근 길이·입술 돌출도를 정밀 계측해 발치·비발치 여부와 인비절라인·클리피씨·설측교정 중 가장 예측 가능성이 높은 장치를 김준헌 병원장(교정학 박사)이 직접 설계합니다.',
          },
        ]}
        pageUrl="https://whitestyle.com/treatments/orthodontics"
      />
      <section
        id="ortho-simulator"
        aria-label="화이트스타일치과 2,615건 3D 디지털 교정 시뮬레이터"
        className="w-full bg-[#071122] text-slate-100 py-14 px-4 sm:px-6 border-y border-sky-400/25"
      >
        <div className="max-w-7xl mx-auto space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="inline-block text-xs font-bold text-cyan-300">
                1994년 개원 33년 · 원내 2,615건 측면 두부계측 실측 데이터 체험
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white break-keep">
                내 치아·골격은 2,615건 중 어디일까? 3D 디지털 교정 시뮬레이터
              </h2>
              <p className="text-sm sm:text-base text-slate-300 max-w-2xl break-keep">
                돌출입·주걱턱·무턱 프리셋과 교정 진행도 슬라이더를 직접 움직여 3D 치열 변화와 한국인 정상 기준 위치를 10초 만에 확인해 보세요.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setSimVersion('v2')}
                className={`min-h-[44px] px-4 rounded-xl text-xs sm:text-sm font-bold cursor-pointer border transition-transform hover:-translate-y-0.5 ${
                  simVersion === 'v2'
                    ? 'bg-cyan-400 text-slate-950 border-transparent'
                    : 'bg-slate-900/80 text-slate-200 border-sky-400/35'
                }`}
              >
                v2 포트폴리오
              </button>
              <button
                type="button"
                onClick={() => setSimVersion('v4')}
                className={`min-h-[44px] px-4 rounded-xl text-xs sm:text-sm font-bold cursor-pointer border transition-transform hover:-translate-y-0.5 ${
                  simVersion === 'v4'
                    ? 'bg-cyan-400 text-slate-950 border-transparent'
                    : 'bg-slate-900/80 text-slate-200 border-sky-400/35'
                }`}
              >
                v4 3D 홀로그램
              </button>
              <a
                href={simSrc}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-4 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center bg-slate-900/80 text-slate-100 border border-sky-400/35 hover:-translate-y-0.5 transition-transform"
              >
                전체화면으로 크게 보기 &rarr;
              </a>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden border border-cyan-400/35 shadow-2xl bg-[#040914]">
            <iframe
              src={simSrc}
              title="화이트스타일치과 2,615건 3D 디지털 교정 시뮬레이터"
              className="w-full border-0 bg-[#040914]"
              style={{ height: '860px' }}
              loading="lazy"
            />
          </div>
          <p className="text-xs leading-relaxed text-slate-400 break-keep">
            안내: 본 시뮬레이터는 원내 2,615건 익명화 통계 기반의 참고·이해용 시각화 도구이며, 의학적 진단·처방이나 실제 치료 결과를 보장하지 않습니다. 정확한 진단과 치료 계획은 내원 후 3D CT·구강검진을 통해 담당 의료진이 직접 결정하며, 개인에 따라 치료 기간과 결과·부작용이 달라질 수 있습니다.
          </p>
        </div>
      </section>
      <div className="bg-white border-t border-slate-200">
        <iframe
          src="/legacy/12126.html"
          className="w-full min-h-screen border-none"
          style={{ minHeight: '3000px' }}
          onLoad={(e) => {
            try {
              const iframe = e.target as HTMLIFrameElement;
              if (iframe.contentWindow) {
                iframe.style.height = iframe.contentWindow.document.body.scrollHeight + 'px';
              }
            } catch (err) {}
          }}
        />
      </div>
    </div>
  );
}
