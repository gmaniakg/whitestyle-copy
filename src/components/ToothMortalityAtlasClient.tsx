'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import './tooth-mortality-atlas.css';

type Lang = 'ko' | 'ja';
type DecadeKey = '<20' | '20s' | '30s' | '40s' | '50s' | '60s' | '70s' | '80+';

const UPPER_FDI = [18, 17, 16, 15, 14, 13, 12, 11, 21, 22, 23, 24, 25, 26, 27, 28];
const LOWER_FDI = [48, 47, 46, 45, 44, 43, 42, 41, 31, 32, 33, 34, 35, 36, 37, 38];

const FDI_NAMES: Record<number, { ko: string; ja: string }> = {
  18: { ko: '상악 우측 사랑니 (제3대구치)', ja: '上顎右側 親知らず（第3大臼歯）' },
  17: { ko: '상악 우측 제2대구치', ja: '上顎右側 第2大臼歯' },
  16: { ko: '상악 우측 제1대구치', ja: '上顎右側 第1大臼歯' },
  15: { ko: '상악 우측 제2소구치', ja: '上顎右側 第2小臼歯' },
  14: { ko: '상악 우측 제1소구치', ja: '上顎右側 第1小臼歯' },
  13: { ko: '상악 우측 송곳니 (견치)', ja: '上顎右側 犬歯' },
  12: { ko: '상악 우측 측절치', ja: '上顎右側 側切歯' },
  11: { ko: '상악 우측 중절치', ja: '上顎右側 中切歯' },
  21: { ko: '상악 좌측 중절치', ja: '上顎左側 中切歯' },
  22: { ko: '상악 좌측 측절치', ja: '上顎左側 側切歯' },
  23: { ko: '상악 좌측 송곳니 (견치)', ja: '上顎左側 犬歯' },
  24: { ko: '상악 좌측 제1소구치', ja: '上顎左側 第1小臼歯' },
  25: { ko: '상악 좌측 제2소구치', ja: '上顎左側 第2小臼歯' },
  26: { ko: '상악 좌측 제1대구치', ja: '上顎左側 第1大臼歯' },
  27: { ko: '상악 좌측 제2대구치', ja: '上顎左側 第2大臼歯' },
  28: { ko: '상악 좌측 사랑니 (제3대구치)', ja: '上顎左側 親知らず（第3大臼歯）' },
  38: { ko: '하악 좌측 사랑니 (제3대구치)', ja: '下顎左側 親知らず（第3大臼歯）' },
  37: { ko: '하악 좌측 제2대구치', ja: '下顎左側 第2大臼歯' },
  36: { ko: '하악 좌측 제1대구치', ja: '下顎左側 第1大臼歯' },
  35: { ko: '하악 좌측 제2소구치', ja: '下顎左側 第2小臼歯' },
  34: { ko: '하악 좌측 제1소구치', ja: '下顎左側 第1小臼歯' },
  33: { ko: '하악 좌측 송곳니 (견치)', ja: '下顎左側 犬歯' },
  32: { ko: '하악 좌측 측절치', ja: '下顎左側 側切歯' },
  31: { ko: '하악 좌측 중절치', ja: '下顎左側 中切歯' },
  41: { ko: '하악 우측 중절치', ja: '下顎右側 中切歯' },
  42: { ko: '하악 우측 측절치', ja: '下顎右側 側切歯' },
  43: { ko: '하악 우측 송곳니 (견치)', ja: '下顎右側 犬歯' },
  44: { ko: '하악 우측 제1소구치', ja: '下顎右側 第1小臼歯' },
  45: { ko: '하악 우측 제2소구치', ja: '下顎右側 第2小臼歯' },
  46: { ko: '하악 우측 제1대구치', ja: '下顎右側 第1大臼歯' },
  47: { ko: '하악 우측 제2대구치', ja: '下顎右側 第2大臼歯' },
  48: { ko: '하악 우측 사랑니 (제3대구치)', ja: '下顎右側 親知らず（第3大臼歯）' },
};

interface DecadeAtlas {
  labelKo: string;
  labelJa: string;
  top10: Array<[number, number]>;
  headlineKo: string;
  headlineJa: string;
  clinicalKo: string;
  clinicalJa: string;
}

const ATLAS_BY_DECADE: Record<DecadeKey, DecadeAtlas> = {
  '<20': {
    labelKo: '10대 이하',
    labelJa: '10代以下',
    top10: [[48, 160], [38, 158], [28, 122], [18, 112], [14, 10], [44, 9], [24, 8], [34, 8], [45, 7], [27, 6]],
    headlineKo: '매복 사랑니 예방 발치와 교정용 소구치 발치 집중기',
    headlineJa: '埋伏親知らずの予防抜歯と矯正用小臼歯抜歯が中心',
    clinicalKo: '10대 후반 매복 사랑니(48·38·28·18)와 돌출입·덧니 교정을 위한 제1소구치(14·24·34·44) 발치가 대부분을 차지합니다. 자연치아 질환 상실은 극히 드물며 예방 교정과 올바른 칫솔질 습관 형성이 평생 구강 건강을 좌우합니다.',
    clinicalJa: '10代後半は埋伏親知らず（48・38・28・18）と歯列矯正に伴う第1小臼歯（14・24・34・44）の抜歯が大半を占めます。疾患による天然歯喪失は極めて少なく、予防管理が一生の歯の寿命を決めます。',
  },
  '20s': {
    labelKo: '20대',
    labelJa: '20代',
    top10: [[48, 845], [38, 793], [18, 730], [28, 726], [46, 74], [14, 72], [24, 68], [36, 61], [16, 57], [37, 56]],
    headlineKo: '상·하악 매복 사랑니 TOP 4 압도적 집중 + 제1대구치 초기 경고',
    headlineJa: '上下親知らずTOP4が圧倒的集中＋第1大臼歯の初期警告',
    clinicalKo: '20대 발치 최상위 4개 치아는 모두 사랑니(48: 845건, 38: 793건, 18: 730건, 28: 726건)입니다. 다만 누운 사랑니를 방치하면 바로 앞 제2대구치(37)와 제1대구치(46·36·16)에 인접면 충치가 진행되므로 3D CT 기반 적기 발치가 중요합니다.',
    clinicalJa: '20代の抜歯上位4本はすべて親知らず（48: 845件、38: 793件、18: 730件、28: 726件）です。横向き埋伏歯を放置すると手前の大臼歯（46・36・37）に虫歯が波及するため、3D CT診断による適期抜歯が重要です。',
  },
  '30s': {
    labelKo: '30대',
    labelJa: '30代',
    top10: [[48, 318], [18, 316], [38, 303], [28, 293], [37, 98], [46, 96], [47, 94], [36, 85], [26, 73], [27, 57]],
    headlineKo: '사랑니 발치와 함께 하악 제1·2대구치(37·46·47·36) 상실 시작',
    headlineJa: '親知らずに続き下顎第1・第2大臼歯（37・46・47・36）の喪失開始',
    clinicalKo: '30대부터는 사랑니 다음으로 하악 어금니(37: 98건, 46: 96건, 47: 94건, 36: 85건) 상실이 뚜렷하게 증가합니다. 치아 균열(크랙)과 초기 치주염이 겹치는 시기이므로 연 1~2회 정기 스케일링과 교합 점검이 필수입니다.',
    clinicalJa: '30代から親知らずに続き下顎大臼歯（37・46・47・36）の喪失が顕著に増加します。歯の破折（クラック）や初期歯周炎が始まる時期のため、年1〜2回の定期スケーリングが不可欠です。',
  },
  '40s': {
    labelKo: '40대',
    labelJa: '40代',
    top10: [[48, 168], [38, 160], [37, 160], [18, 146], [27, 141], [47, 140], [28, 136], [17, 125], [26, 121], [46, 121]],
    headlineKo: '사랑니에서 상·하악 어금니 치주·파절 상실로 전환되는 분기점',
    headlineJa: '親知らずから上下奥歯の歯周・破折喪失へ移行する転換期',
    clinicalKo: '40대에는 하악 제2대구치(37: 160건)가 사랑니와 동률 수준까지 올라오며 상·하악 제1·2대구치(27·47·17·26·46) 전반에서 치주염과 근관 재감염으로 인한 발치가 본격화됩니다. 치주과 전문의 협진으로 자연치아 보존 한계를 정밀 진단해야 합니다.',
    clinicalJa: '40代では下顎第2大臼歯（37: 160件）が親知らずと並ぶ水準に達し、上下大臼歯全体で歯周炎や歯根破折による抜歯が本格化します。歯周科専門医との精密診断による早期介入が重要です。',
  },
  '50s': {
    labelKo: '50대',
    labelJa: '50代',
    top10: [[17, 259], [27, 247], [26, 247], [16, 244], [46, 224], [47, 211], [15, 207], [37, 206], [25, 200], [36, 195]],
    headlineKo: '상·하악 제1·2대구치(17·27·26·16·46·47) 100% 어금니 집중 상실기',
    headlineJa: '上下第1・第2大臼歯（17・27・26・16・46・47）の集中喪失ピーク',
    clinicalKo: '50대 최다 상실 TOP 10은 사랑니 없이 100% 상·하악 어금니와 제2소구치(17: 259건, 27·26: 각 247건, 16: 244건, 46: 224건)로 채워집니다. 상악 대구치 발치 후 방치하면 상악동 함기화와 치조골 흡수가 빠르게 진행되므로 적기 임플란트 설계가 중요합니다.',
    clinicalJa: '50代の喪失TOP10は親知らずを除き100%が上下大臼歯・第2小臼歯（17: 259件、27・26: 各247件、16: 244件、46: 224件）です。上顎大臼歯の抜歯後放置は骨吸収を早めるため、適切なタイミングでの補綴設計が重要です。',
  },
  '60s': {
    labelKo: '60대',
    labelJa: '60代',
    top10: [[46, 164], [27, 162], [17, 154], [26, 149], [37, 149], [36, 148], [47, 146], [16, 140], [15, 139], [24, 136]],
    headlineKo: '대구치 전 영역(46·27·17·26·37·36·47·16) 및 소구치 복합 상실기',
    headlineJa: '大臼歯全域（46・27・17・26・37・36・47・16）と小臼歯の複合喪失期',
    clinicalKo: '60대는 하악 제1대구치(46: 164건)를 필두로 좌우 대칭 대구치와 상악 소구치(15·24)까지 복합 상실이 나타납니다. 만 65세 건강보험 임플란트(평생 2개, 본인부담 30%)와 치주과 전문의 3·6·12개월 정기 리콜을 적극 활용할 시기입니다.',
    clinicalJa: '60代は下顎第1大臼歯（46: 164件）を筆頭に左右対称の大臼歯と上顎小臼歯（15・24）の複合喪失が進みます。3D CT精密骨量評価と歯周科専門医の3・6・12か月リコールで残存歯と咬合を守ります。',
  },
  '70s': {
    labelKo: '70대',
    labelJa: '70代',
    top10: [[46, 60], [14, 55], [23, 51], [45, 51], [11, 50], [21, 44], [12, 44], [13, 43], [22, 42], [26, 40]],
    headlineKo: '어금니 상실 이후 상악 전치부(11·21·12·22) 및 송곳니(13·23) 이행기',
    headlineJa: '奥歯喪失後に上顎前歯部（11・21・12・22）・犬歯へ負担が移行',
    clinicalKo: '50~60대에 어금니 지지력이 약해지면 70대에는 앞니와 송곳니(11·21·12·22·13·23)에 과도한 저작력이 집중되며 전치부 동요·발치가 급증합니다. 어금니 교합 고경을 회복해 주는 것이 잔존 앞니를 지키는 가장 효과적인 방어선입니다.',
    clinicalJa: '50〜60代で奥歯の咬合支持が低下すると、70代では前歯・犬歯（11・21・12・22・13・23）に過度な咬合力が集中し喪失が急増します。臼歯部の咬合回復が残存前歯を守る最善策です。',
  },
  '80+': {
    labelKo: '80대 이상',
    labelJa: '80代以上',
    top10: [[41, 10], [21, 9], [42, 9], [32, 8], [11, 8], [12, 7], [47, 7], [31, 7], [24, 7], [15, 7]],
    headlineKo: '최후 잔존 치아인 하악·상악 전치부(41·21·42·32·11) 보존 핵심기',
    headlineJa: '最後まで残存する上下前歯部（41・21・42・32・11）の保存が最重要',
    clinicalKo: '생애 가장 오래 버티는 하악·상악 앞니(41·21·42·32·11·31)까지 상실이 도달하는 시기입니다. 전신질환 부담이 큰 수면마취 대신 의식을 유지하는 3단계 무통 국소마취와 최소 침습 임플란트·틀니 지지 설계로 안전한 식사를 돕습니다.',
    clinicalJa: '生涯で最も長く残りやすい上下前歯（41・21・42・32・11・31）に喪失が及ぶ時期です。全身負担を避けた3段階無痛局所麻酔と低侵襲な咬合支持設計により、安全に噛める生活を支えます。',
  },
};

function heatLevel(count: number, maxCount: number): number {
  if (count <= 0 || maxCount <= 0) return 0;
  const r = count / maxCount;
  if (r >= 0.78) return 4;
  if (r >= 0.5) return 3;
  if (r >= 0.22) return 2;
  return 1;
}

export default function ToothMortalityAtlasClient({ lang }: { lang: Lang }) {
  const isJa = lang === 'ja';
  const [decade, setDecade] = useState<DecadeKey>('50s');

  const data = ATLAS_BY_DECADE[decade];
  const countMap = new Map<number, number>(data.top10);
  const maxCnt = data.top10.length > 0 ? data.top10[0][1] : 1;

  return (
    <div className="epi-root">
      <div className="epi-container">
        <nav className="epi-topbar" aria-label={isJa ? 'パンくずリスト' : '탐색 경로'}>
          <div className="epi-breadcrumb">
            <Link href={isJa ? '/ja' : '/'}>{isJa ? 'ホワイトスタイル歯科' : '화이트스타일치과의원'}</Link>
            <span>/</span>
            <Link href={isJa ? '/whitebook/ja' : '/whitebook'}>{isJa ? '公式白書' : '임상 백서'}</Link>
            <span>/</span>
            <span>{isJa ? '年齢別 歯の喪失疫学アトラス' : '연령별 치아 상실 역학 아틀라스'}</span>
          </div>
          <div className="epi-lang-switch">
            <Link href="/whitebook/tooth-mortality-atlas" className="epi-pill">
              한국어 아틀라스
            </Link>
            <Link href="/whitebook/ja/tooth-mortality-atlas" className="epi-pill">
              日本語アトラス
            </Link>
          </div>
        </nav>

        <header className="epi-card">
          <div className="epi-eyebrow">
            {isJa
              ? '1994年開院・創業33年｜江南駅ホワイトスタイル歯科 20,034件 抜歯疫学アトラス'
              : '1994년 개원 · 33년 전통 | 강남역 화이트스타일치과의원 20,034건 치아 상실 역학 아틀라스'}
          </div>
          <h1 className="epi-h1">
            {isJa
              ? '年代別に最も失われやすい歯 TOP 10：20,034件の臨床抜歯マップ'
              : '연령별 가장 많이 빠지는 치아 TOP 10: 20,034건 임상 발치 역학 지도'}
          </h1>
          <p className="epi-lead">
            {isJa
              ? 'ソウル江南駅ホワイトスタイル歯科医院（金俊憲病院長・李奉珍代表院長・朴宣恵歯周科専門医の3名協診）の匿名化臨床記録20,034件を国際FDI歯式（11〜48）で解析し、10代から80代以上まで年代別に喪失リスクが高い歯を可視化しました。'
              : '강남역 화이트스타일치과의원(김준헌 병원장 · 이봉진 대표원장 · 박선혜 치주과 전문의 3인 협진)의 비식별 임상 발치 기록 20,034건을 국제 FDI 치식(11~48) 기준으로 집계해, 10대부터 80대 이상까지 어느 시기에 어떤 치아를 가장 먼저 지켜야 하는지 투명하게 공개합니다.'}
          </p>

          <div className="epi-kpi-grid">
            <div className="epi-kpi">
              <div className="epi-kpi-label">{isJa ? '総解析抜歯件数' : '총 분석 발치 건수'}</div>
              <div className="epi-kpi-val">20,034</div>
              <div className="epi-kpi-sub">{isJa ? '国際FDI 32歯式完全分類（k匿名性準拠）' : '국제 FDI 32치식 완전 분류 (비식별 집계)'}</div>
            </div>
            <div className="epi-kpi">
              <div className="epi-kpi-label">{isJa ? '20代 最多喪失群' : '20대 최다 발치 TOP 4'}</div>
              <div className="epi-kpi-val">48·38·18·28</div>
              <div className="epi-kpi-sub">{isJa ? '埋伏親知らず4本が上位独占（計3,094件）' : '매복 사랑니 4개 최상위 집중 (총 3,094건)'}</div>
            </div>
            <div className="epi-kpi">
              <div className="epi-kpi-label">{isJa ? '50代 最多喪失群' : '50대 최다 상실 집중구간'}</div>
              <div className="epi-kpi-val">17·27·26·16</div>
              <div className="epi-kpi-sub">{isJa ? '上下第1・第2大臼歯がTOP 10を独占' : '상·하악 제1·2대구치 TOP 10 100% 집중'}</div>
            </div>
            <div className="epi-kpi">
              <div className="epi-kpi-label">{isJa ? '70〜80代 移行パターン' : '70~80대+ 이행 패턴'}</div>
              <div className="epi-kpi-val">11·21·41·42</div>
              <div className="epi-kpi-sub">{isJa ? '臼歯喪失後に上下前歯部へ負荷集中' : '어금니 지지 상실 후 전치부로 집중 이행'}</div>
            </div>
          </div>
        </header>

        <section className="epi-card" aria-labelledby="epi-map-heading">
          <h2 id="epi-map-heading" className="epi-h2">
            {isJa ? '1. 年代別 32歯式インタラクティブ抜歯ヒートマップ' : '1. 연령대별 32치식 인터랙티브 치아 상실 히트맵'}
          </h2>
          <p className="epi-p">
            {isJa
              ? '下の年代ボタンを選択すると、該当年代で実際に喪失頻度が高かった上位10本の歯が上顎・下顎の歯列図上で濃く表示されます。'
              : '아래 연령대를 선택하면 해당 연령에서 실제 상실 빈도가 가장 높았던 상위 10개 치아가 상악·하악 치열도 위에 진하게 표시됩니다.'}
          </p>

          <div className="epi-chip-row" role="group" aria-label={isJa ? '年代選択' : '연령대 선택'}>
            {(Object.keys(ATLAS_BY_DECADE) as DecadeKey[]).map((dk) => (
              <button
                key={dk}
                type="button"
                className="epi-chip"
                aria-pressed={decade === dk}
                onClick={() => setDecade(dk)}
              >
                {isJa ? ATLAS_BY_DECADE[dk].labelJa : ATLAS_BY_DECADE[dk].labelKo}
              </button>
            ))}
          </div>

          <div className="epi-arch-wrap" aria-live="polite">
            <div className="epi-arch-label">
              {isJa ? '上顎（右側 18〜11 ｜ 左側 21〜28）' : '상악 치열 (우측 18~11 | 좌측 21~28)'}
            </div>
            <div className="epi-arch-row">
              {UPPER_FDI.map((fdi) => {
                const cnt = countMap.get(fdi) ?? 0;
                const lvl = heatLevel(cnt, maxCnt);
                return (
                  <div
                    key={fdi}
                    className={`epi-tooth epi-lvl-${lvl}`}
                    title={`${fdi} ${isJa ? FDI_NAMES[fdi].ja : FDI_NAMES[fdi].ko}: ${cnt > 0 ? cnt : '-'}`}
                  >
                    <span className="epi-tooth-fdi">{fdi}</span>
                    <span className="epi-tooth-cnt">{cnt > 0 ? cnt.toLocaleString() : '-'}</span>
                  </div>
                );
              })}
            </div>

            <div className="epi-arch-label">
              {isJa ? '下顎（右側 48〜41 ｜ 左側 31〜38）' : '하악 치열 (우측 48~41 | 좌측 31~38)'}
            </div>
            <div className="epi-arch-row epi-arch-row-lower">
              {LOWER_FDI.map((fdi) => {
                const cnt = countMap.get(fdi) ?? 0;
                const lvl = heatLevel(cnt, maxCnt);
                return (
                  <div
                    key={fdi}
                    className={`epi-tooth epi-lvl-${lvl}`}
                    title={`${fdi} ${isJa ? FDI_NAMES[fdi].ja : FDI_NAMES[fdi].ko}: ${cnt > 0 ? cnt : '-'}`}
                  >
                    <span className="epi-tooth-fdi">{fdi}</span>
                    <span className="epi-tooth-cnt">{cnt > 0 ? cnt.toLocaleString() : '-'}</span>
                  </div>
                );
              })}
            </div>

            <div className="epi-legend">
              <span className="epi-legend-item">
                <span className="epi-swatch epi-lvl-4" />
                {isJa ? '最上位リスク（ピーク78%以上）' : '최상위 위험 (최다치 78% 이상)'}
              </span>
              <span className="epi-legend-item">
                <span className="epi-swatch epi-lvl-3" />
                {isJa ? '高リスク（50〜77%）' : '고위험 (50~77%)'}
              </span>
              <span className="epi-legend-item">
                <span className="epi-swatch epi-lvl-2" />
                {isJa ? '注意群（22〜49%）' : '주의군 (22~49%)'}
              </span>
              <span className="epi-legend-item">
                <span className="epi-swatch epi-lvl-0" />
                {isJa ? 'TOP 10外' : 'TOP 10 외'}
              </span>
            </div>
          </div>

          <div className="epi-insight">
            <div className="epi-insight-title">
              {isJa
                ? `${data.labelJa}の臨床特徴：${data.headlineJa}`
                : `${data.labelKo} 임상 특징: ${data.headlineKo}`}
            </div>
            <p>{isJa ? data.clinicalJa : data.clinicalKo}</p>
          </div>

          <div className="epi-table-wrap">
            <table className="epi-table">
              <thead>
                <tr>
                  <th>{isJa ? '順位' : '순위'}</th>
                  <th>{isJa ? 'FDI歯番' : 'FDI 치식'}</th>
                  <th>{isJa ? '歯の名称' : '치아 명칭'}</th>
                  <th className="num">{isJa ? '観測抜歯件数' : '관측 발치 건수'}</th>
                </tr>
              </thead>
              <tbody>
                {data.top10.map(([fdi, cnt], i) => (
                  <tr key={fdi}>
                    <td>{i + 1}</td>
                    <td>{fdi}</td>
                    <td>{isJa ? FDI_NAMES[fdi].ja : FDI_NAMES[fdi].ko}</td>
                    <td className="num">{cnt.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="epi-card" aria-labelledby="epi-krjp-heading">
          <h2 id="epi-krjp-heading" className="epi-h2">
            {isJa
              ? '2. 性別・日韓別の抜歯実測データと歯周病（K05）予防スケーリング効果'
              : '2. 성별·한일 실측 발치 비교 및 치주질환(K05) 정기 스케일링 보존 효과'}
          </h2>
          <p className="epi-p">
            {isJa
              ? '本院31,715名（韓国人27,328名・日本人3,069名／女性15,875名・男性14,571名）の非識別化疫学データでは、すべての年代（10代〜80代以上）で歯肉炎・歯周病（K05、計4,649名）が最多疾患でした。性別・日韓別の抜歯傾向および定期スケーリングによる天然歯保存効果の実測結果を公開します。'
              : '본원 총 31,715명(한국인 27,328명 · 일본인 3,069명 / 여성 15,875명 · 남성 14,571명)의 비식별 역학 분석에서 10대부터 80대 이상까지 모든 연령대 1위 상병은 치은염 및 치주질환(K05, 총 4,649명)이었습니다. 성별·한일 발치 특징과 정기 스케일링의 실제 자연치아 보존 효과를 공개합니다.'}
          </p>
          <div className="epi-table-wrap">
            <table className="epi-table">
              <thead>
                <tr>
                  <th>{isJa ? '区分' : '구분'}</th>
                  <th>{isJa ? 'ホワイトスタイル歯科 実測データ（18,309件）' : '화이트스타일치과 자체 실측 데이터 (18,309건)'}</th>
                  <th>{isJa ? '推奨予防・治療戦略' : '권장 예방·치료 전략'}</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>{isJa ? '男性 vs 女性' : '남성 vs 여성'}</strong></td>
                  <td>
                    {isJa
                      ? '男性は機能的奥歯（46番451件・47番445件・37番437件・26番417件）の喪失が女性の1.63〜1.89倍に集中。保険インプラント10年生存率も女性98.41%に対し男性95.81%（PMC11856851 RR 1.21と一致）。'
                      : '남성은 기능 어금니(46번 451건 · 47번 445건 · 37번 437건 · 26번 417건) 발치가 여성의 1.63~1.89배에 집중. 건강보험 임플란트 10년 생존율도 여성 98.41% vs 남성 95.81%(PMC11856851 RR 1.21과 일치).'}
                  </td>
                  <td>
                    {isJa
                      ? '男性は臼歯部咬合調整と3〜6か月歯周リコール、女性は50〜60代閉経期問診と前歯部軟組織・骨保存管理。'
                      : '남성은 어금니 교합 분산과 3~6개월 치주 리콜, 여성은 50~60대 폐경기 문진과 전치부 연조직·골 보존 관리.'}
                  </td>
                </tr>
                <tr>
                  <td><strong>{isJa ? '韓国 vs 日本' : '한국 vs 일본'}</strong></td>
                  <td>
                    {isJa
                      ? '韓国患者（27,328名）の抜歯TOP10は親知らず4本＋大臼歯6本（46・37・47・26・16・27）に100%集中。一方、日本患者（3,069名）では上顎第1小臼歯（24番・52件）が全体7位に入り、歯列矯正・審美改善ニーズの高さを反映（BMJ Open歯周有病率：韓国31.4%・日本42.1%）。'
                      : '한국 환자(27,328명) 발치 TOP 10은 사랑니 4개 외 100% 어금니(46·37·47·26·16·27)에 집중된 반면, 일본 환자(3,069명)는 상악 제1소구치(24번 · 52건)가 7위에 올라 교정·심미 발치 비중이 높음(BMJ Open 치주 유병률 한국 31.4% vs 일본 42.1%).'}
                  </td>
                  <td>
                    {isJa
                      ? '韓国在住者は年1回保険スケーリングと満65歳保険インプラント活用、日本在住者は専任通訳3名（+82-10-3046-5010）による短期集中渡韓＋LINEフォローを推奨。'
                      : '국내 환자는 연 1회 건강보험 스케일링 및 적기 보철 회복, 일본 환자는 전담 통역 3명(+82-10-3046-5010) 기반 최단 2~4회 단기 방한 및 귀국 후 LINE 원격 리콜 권장.'}
                  </td>
                </tr>
                <tr>
                  <td><strong>{isJa ? '定期スケーリング保存効果（40〜60代）' : '정기 스케일링 보존 효과 (40~60대)'}</strong></td>
                  <td>
                    {isJa
                      ? '2年以上追跡コホート（親知らず・初診90日除外）で定期スケーリング群は不定期群に比べ、40代無抜歯保存80.72% vs 57.28%（人年補正抜歯率-33.8%）、50代63.55% vs 50.83%、60代66.25% vs 47.37%（-22.3%）を達成。'
                      : '2년 이상 추적 코호트(사랑니 · 초진 90일 제외)에서 정기 스케일링 예방군은 간헐군 대비 40대 무발치 보존율 80.72% vs 57.28%(인년 보정 발치율 -33.8%), 50대 63.55% vs 50.83%, 60대 66.25% vs 47.37%(-22.3%)를 기록.'}
                  </td>
                  <td>
                    {isJa
                      ? '40代以降の歯周病（K05）進行を止めるため、症状がなくても6か月〜1年ごとの歯周科専門医チェックとスケーリング継続が最も確実な天然歯防衛策です。'
                      : '40대 이후 치주질환(K05) 진행을 차단하기 위해 통증이 없더라도 6개월~1년 주기 치주과 전문의 검진과 정기 스케일링을 유지하는 것이 가장 확실한 자연치아 방어선입니다.'}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="epi-card" aria-labelledby="epi-next-heading">
          <h2 id="epi-next-heading" className="epi-h2">
            {isJa ? '3. 抜歯後の長期予後と20年インプラント生存率データ' : '3. 치아 상실 이후 20년 임플란트 장기 생존율 검증 연결'}
          </h2>
          <p className="epi-p">
            {isJa
              ? '特に50〜60代で集中的に失われる大臼歯部は、抜歯後の放置期間が長くなるほど歯槽骨吸収と隣在歯の傾斜が進行します。本院の20年間（2006〜2026年）インプラント長期生存率白書では、50代実測維持率98.07%、保険完全登録10年累積生存率95.76%、15〜20年実測維持率95.60%の詳細を公開しています。'
              : '특히 50~60대에 집중 상실되는 상·하악 어금니는 발치 후 방치 기간이 길어질수록 치조골 흡수와 인접 치아 쓰러짐이 빨라집니다. 본원의 20년(2006~2026) 임플란트 장기 생존율 백서에서 50대 방사선 실측 유지율 98.07%, 건강보험 완전등록 10년 생존율 95.76%, 15~20년 실측 유지율 95.60%의 세부 지표를 함께 확인하실 수 있습니다.'}
          </p>

          <aside className="epi-ip-box" aria-label={isJa ? '知的財産権および引用規定' : '지적재산권 및 인용 규정'}>
            <div className="epi-ip-title">
              {isJa
                ? '知的財産権および引用・出典明記の義務について'
                : '지적재산권 귀속 및 인용·출처 표기 의무 고지'}
            </div>
            <p>
              {isJa
                ? '本コホート資料・臨床統計・解析結果および歯の喪失マップに関する一切の知的財産権はホワイトスタイル歯科医院（WhiteStyle Dental Clinic）に帰属します。本院のコホート資料および結果を引用・抜粋・使用される場合は、必ずホワイトスタイル歯科医院の知的財産権および出典であることを明確に表示しなければならず、無断転載・盗用・出典無記載などこれに違反した場合、関連法令に基づき厳正な法的措置を講じます。'
                : '본 코호트 자료·임상 통계·분석 결과 및 치아 상실 지도의 모든 지적재산권은 화이트스타일치과의원(WhiteStyle Dental Clinic)에 귀속됩니다. 본원의 코호트 자료와 결과를 인용·발췌·가공 또는 사용할 경우 반드시 화이트스타일치과의원의 지적재산권 및 출처임을 명확히 밝혀야 하며, 무단 복제·도용·출처 누락 등 이를 위반할 시 저작권법 및 부정경쟁방지법 등 관련 법령에 따라 민·형사상 의법 조치합니다.'}
            </p>
          </aside>

          <div className="epi-cta-row">
            <Link
              href={isJa ? '/whitebook/ja/implant-survival-20yr' : '/whitebook/implant-survival-20yr'}
              className="epi-btn epi-btn-primary"
            >
              {isJa ? '20年インプラント長期生存率白書を見る' : '20년 임플란트 장기 생존율 백서 보기'}
            </Link>
            {isJa ? (
              <>
                <a
                  href="https://line.me/ti/p/~whitestyle1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="epi-btn epi-btn-secondary"
                >
                  LINE 日本語直通相談 (ID: whitestyle1)
                </a>
                <a href="tel:+821030465010" className="epi-btn epi-btn-outline">
                  日本語通訳直通電話 (+82-10-3046-5010)
                </a>
              </>
            ) : (
              <>
                <a
                  href="https://booking.naver.com/booking/13/bizes/265482"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="epi-btn epi-btn-secondary"
                >
                  네이버 빠른 예약 (1분 완료)
                </a>
                <a href="tel:15777287" className="epi-btn epi-btn-outline">
                  대표전화 상담 (1577-7287 / 02-569-7528)
                </a>
              </>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
