'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import './implant-survival-20yr.css';

type Lang = 'ko' | 'ja';
type AgeKey = '20s' | '30s' | '40s' | '50s' | '60s' | '70s' | '80+';
type HorizonKey = '5y' | '10y' | '15y' | '20y';

interface AgeProfile {
  labelKo: string;
  labelJa: string;
  retention: string;
  mblStable: string;
  sampleN: number;
  topTeethKo: string;
  topTeethJa: string;
  adviceKo: string;
  adviceJa: string;
}

const AGE_PROFILES: Record<AgeKey, AgeProfile> = {
  '20s': {
    labelKo: '20대',
    labelJa: '20代',
    retention: '100.0%',
    mblStable: '100.0%',
    sampleN: 46,
    topTeethKo: '매복 사랑니(48·38·18·28) 및 교정 소구치 발치 집중',
    topTeethJa: '埋伏親知らず（48・38・18・28）および矯正小臼歯の抜歯が中心',
    adviceKo: '골밀도가 우수해 단일 임플란트 장기 안정성이 매우 높습니다. 인접 자연치아 보호와 교합 균형 유지가 핵심입니다.',
    adviceJa: '骨密度が良好で単歯インプラントの長期安定性が非常に高い世代です。隣接する天然歯の保護と咬合バランスの維持が重要です。',
  },
  '30s': {
    labelKo: '30대',
    labelJa: '30代',
    retention: '100.0%',
    mblStable: '100.0%',
    sampleN: 111,
    topTeethKo: '사랑니(48·18·38·28) 이후 제1·2대구치(37·46·47) 관리 시작',
    topTeethJa: '親知らずに続き第一・第二大臼歯（37・46・47）のケア開始時期',
    adviceKo: '초기 치주염과 어금니 파절이 시작되는 시기입니다. 6개월 단위 스케일링으로 자연치아와 임플란트를 함께 보존합니다.',
    adviceJa: '初期歯周炎や奥歯の破折が始まりやすい時期です。6か月ごとのスケーリングで天然歯とインプラントを同時に守ります。',
  },
  '40s': {
    labelKo: '40대',
    labelJa: '40代',
    retention: '96.49%',
    mblStable: '96.49%',
    sampleN: 484,
    topTeethKo: '제2대구치(37·27·47·17) 및 제1대구치(26·46) 상실 증가',
    topTeethJa: '第二大臼歯（37・27・47・17）および第一大臼歯（26・46）の喪失増加',
    adviceKo: '저작력이 강한 어금니 부위는 교합 과부하 관리와 맞춤형 지대주 설계, 정기적인 잇몸 염증 점검이 중요합니다.',
    adviceJa: '咬合力が強い臼歯部では咬合負担の分散とカスタムアバットメント設計、定期的な歯周メンテナンスが長期安定の鍵となります。',
  },
  '50s': {
    labelKo: '50대',
    labelJa: '50代',
    retention: '98.07%',
    mblStable: '97.95%',
    sampleN: 1558,
    topTeethKo: '상·하악 제1·2대구치(17·27·26·16·46·47·37·36) 집중 상실기',
    topTeethJa: '上下第一・第二大臼歯（17・27・26・16・46・47・37・36）の集中喪失期',
    adviceKo: '본원 최다 임상 구간(1,558개 검증)으로 98.07%의 높은 장기 유지율을 기록했습니다. 치주과 전문의 협진 3·6·12개월 리콜이 예후를 좌우합니다.',
    adviceJa: '当院最多の臨床検証群（1,558本）で98.07%の高い長期維持率を実証。歯周科専門医との3・6・12か月リコールが長期予後を支えます。',
  },
  '60s': {
    labelKo: '60대',
    labelJa: '60代',
    retention: '97.37%',
    mblStable: '96.90%',
    sampleN: 1482,
    topTeethKo: '대구치(46·27·17·26·37·36·47·16) 및 소구치(15·24) 복합 상실',
    topTeethJa: '大臼歯（46・27・17・26・37・36・47・16）および小臼歯の複合喪失',
    adviceKo: '만 65세 건강보험 임플란트(본인부담 30%, 평생 2개) 적용 대상이며, 고혈압·당뇨 등 전신질환 문진과 3단계 무통 국소마취로 안전하게 시술합니다.',
    adviceJa: '歯周病や全身疾患（高血圧・糖尿病など）を考慮した事前問診と3段階無痛局所麻酔により、身体への負担を抑えて安全に治療します。',
  },
  '70s': {
    labelKo: '70대',
    labelJa: '70代',
    retention: '97.70%',
    mblStable: '97.70%',
    sampleN: 522,
    topTeethKo: '어금니 상실 이후 상·하악 전치부(11·21·12·22) 및 소구치 이행',
    topTeethJa: '奥歯喪失後の上下前歯部（11・21・12・22）および小臼歯への移行期',
    adviceKo: '고령이라도 3D CT 정밀 골밀도 평가와 치주과 전문의 사후관리가 동반되면 97% 이상의 장기 기능 유지가 가능합니다.',
    adviceJa: 'ご高齢であっても3D CTによる精密な骨密度評価と歯周科専門医の定期管理を組み合わせることで、97%以上の長期機能維持が可能です。',
  },
  '80+': {
    labelKo: '80대+',
    labelJa: '80代以上',
    retention: '100.0%',
    mblStable: '100.0%',
    sampleN: 33,
    topTeethKo: '잔존 하악·상악 전치부(41·21·42·32·11) 보존 및 틀니 지지 중요',
    topTeethJa: '残存上下前歯部（41・21・42・32・11）の保存と咬合支持が重要',
    adviceKo: '수면마취 없이 의식을 유지하는 3단계 무통 국소마취로 전신 안전을 최우선하며 최소 침습 저작 회복을 지향합니다.',
    adviceJa: '全身リスクのある睡眠麻酔を行わず、意識を保った3段階無痛局所麻酔で安全性を最優先した低侵襲治療を行います。',
  },
};

const HORIZON_DATA: Record<
  HorizonKey,
  {
    labelKo: string;
    labelJa: string;
    rate: string;
    mbl: string;
    cohortKo: string;
    cohortJa: string;
  }
> = {
  '5y': {
    labelKo: '5년 (보험 완전등록 / 3~5년 방사선)',
    labelJa: '5年（保険完全登録／3〜5年X線検証）',
    rate: '97.56% (방사선 3~5년 98.38%)',
    mbl: '98.38%',
    cohortKo: '건강보험 완전등록 1,134개(초기 실패 포함) 97.56% · 방사선 3~5년 742개 98.38%',
    cohortJa: '保険完全登録1,134本（初期失敗含む）97.56%・X線3〜5年742本 98.38%',
  },
  '10y': {
    labelKo: '10년 (보험 완전등록 / 10~15년 방사선)',
    labelJa: '10年（保険完全登録／10〜15年X線検証）',
    rate: '95.76% (방사선 10~15년 97.94%)',
    mbl: '97.94%',
    cohortKo: '건강보험 완전등록 1,134개 10년 누적 95.76% · 방사선 10~15년 833명(436개) 97.94%',
    cohortJa: '保険完全登録1,134本 10年累積95.76%・X線10〜15年833名（436本）97.94%',
  },
  '15y': {
    labelKo: '15~18년 초장기 방사선 실측',
    labelJa: '15〜18年 超長期X線実測',
    rate: '97.01%',
    mbl: '97.01%',
    cohortKo: '2006~2026 크로스 검증 15~18년 추적 256명(기준 134개 중 130개 온전 유지)',
    cohortJa: '2006〜2026年 15〜18年追跡256名（基準134本中130本が良好維持）',
  },
  '20y': {
    labelKo: '18~20.37년 최장기 방사선 실측',
    labelJa: '18〜20.37年 最長期X線実測',
    rate: '93.97% (15년+ 전체 95.60%)',
    mbl: '93.97%',
    cohortKo: '18~20.37년 추적 88명(기준 116개 중 109개 온전 유지) · 15년 이상 전체 344명 95.60%',
    cohortJa: '18〜20.37年追跡88名（基準116本中109本が良好維持）・15年以上全体344名 95.60%',
  },
};

export default function ImplantSurvival20YrClient({ lang }: { lang: Lang }) {
  const isJa = lang === 'ja';
  const [age, setAge] = useState<AgeKey>('50s');
  const [horizon, setHorizon] = useState<HorizonKey>('10y');
  const [regularRecall, setRegularRecall] = useState<boolean>(true);

  const profile = AGE_PROFILES[age];
  const hInfo = HORIZON_DATA[horizon];

  return (
    <div className="ws20-root">
      <div className="ws20-container">
        <nav className="ws20-topbar" aria-label={isJa ? 'パンくずリスト' : '탐색 경로'}>
          <div className="ws20-breadcrumb">
            <Link href={isJa ? '/ja' : '/'}>{isJa ? 'ホワイトスタイル歯科' : '화이트스타일치과의원'}</Link>
            <span>/</span>
            <Link href={isJa ? '/whitebook/ja' : '/whitebook'}>{isJa ? '公式白書' : '임상 백서'}</Link>
            <span>/</span>
            <span>{isJa ? '20年インプラント長期生存率コホート' : '20년 임플란트 장기 생존율 백서'}</span>
          </div>
          <div className="ws20-lang-switch">
            <Link href="/whitebook/implant-survival-20yr" className="ws20-pill-link">
              한국어 백서
            </Link>
            <Link href="/whitebook/ja/implant-survival-20yr" className="ws20-pill-link">
              日本語白書
            </Link>
          </div>
        </nav>

        <header className="ws20-hero">
          <div className="ws20-eyebrow">
            {isJa
              ? '1994年開院・創業33年｜2006年〜2026年 20年間臨床・パノラマX線縦断解析'
              : '1994년 개원 · 33년 전통 | 2006~2026년 20년 임상·방사선 종단 검증 리포트'}
          </div>
          <h1 className="ws20-h1">
            {isJa
              ? 'ホワイトスタイル歯科医院 20年間（2006〜2026）インプラント長期生存率および歯の喪失疫学白書'
              : '강남역 화이트스타일치과의원 20년(2006~2026) 임플란트 장기 생존율 및 치아 상실 역학 백서'}
          </h1>
          <p className="ws20-lead">
            {isJa
              ? 'ソウル江南駅ホワイトスタイル歯科医院のインプラント診療は、3D CT精密診断と3段階無痛局所麻酔のもと、キム・ジュンホン病院長・イ・ボンジン代表院長・パク・ソンヘ院長（歯周科専門医）の3名専門医協診体制で実施しています。2006年から2026年までの匿名化臨床記録と最長20.37年間のパノラマX線縦断データを透明に公開します。'
              : '강남역 화이트스타일치과의원 임플란트는 3D CT 정밀 진단과 3단계 통증 완화 무통 국소마취 시스템을 바탕으로, 치의학박사 김준헌 병원장 · 이봉진 대표원장 · 박선혜 원장(보건복지부 인증 치주과 전문의) 3인 원장단 협진을 통해 식립부터 최종 보철·정기 검진까지 안전하게 진행합니다. 2006년부터 2026년까지 최장 20.37년간 축적된 비식별 임상·방사선 교차 검증 결과를 있는 그대로 투명하게 공개합니다.'}
          </p>

          <div className="ws20-kpi-grid">
            <div className="ws20-kpi">
              <div className="ws20-kpi-label">
                {isJa ? '保険完全登録 5年累積生存率' : '건강보험 완전등록 5년 생존율'}
              </div>
              <div className="ws20-kpi-val">97.56%</div>
              <div className="ws20-kpi-sub">
                {isJa ? 'n=1,134本（初期失敗含む・95% CI 96.16〜98.45%）' : 'n=1,134개 (초기 실패 포함 · 95% CI 96.16~98.45%)'}
              </div>
            </div>
            <div className="ws20-kpi">
              <div className="ws20-kpi-label">
                {isJa ? '保険完全登録 10年累積生存率' : '건강보험 완전등록 10년 생존율'}
              </div>
              <div className="ws20-kpi-val">95.76%</div>
              <div className="ws20-kpi-sub">
                {isJa ? 'n=1,134本（95% CI 92.67〜97.57%）' : 'n=1,134개 (95% CI 92.67~97.57%)'}
              </div>
            </div>
            <div className="ws20-kpi">
              <div className="ws20-kpi-label">
                {isJa ? '15〜20.37年 X線実測維持率' : '15~20.37년 방사선 실측 유지율'}
              </div>
              <div className="ws20-kpi-val">95.60%</div>
              <div className="ws20-kpi-sub">
                {isJa ? '15年以上追跡344名・基準250本（18〜20年 93.97%）' : '15년 이상 추적 344명 · 기준 250개 (18~20년 93.97%)'}
              </div>
            </div>
            <div className="ws20-kpi">
              <div className="ws20-kpi-label">
                {isJa ? '辺縁骨安定率（骨吸収2mm未満）' : '방사선 변연골 안정률 (MBL < 2mm)'}
              </div>
              <div className="ws20-kpi-val">97.73%</div>
              <div className="ws20-kpi-sub">
                {isJa ? '統合縦断コホート2,193名（総9,374本観測）' : '통합 종단 검증 2,193명 (총 9,374개 임플란트 관측)'}
              </div>
            </div>
          </div>
        </header>

        <section className="ws20-section" aria-labelledby="ws20-table-title">
          <h2 id="ws20-table-title" className="ws20-h2">
            {isJa
              ? '1. 追跡期間別の実測維持率および辺縁骨安定率（2006〜2026年 統合コホート）'
              : '1. 추적 기간별 방사선 실측 유지율 및 변연골 안정률 (2006~2026 통합 코호트)'}
          </h2>
          <p className="ws20-p">
            {isJa
              ? '2006年〜2026年の間に3年から最長20.37年間パノラマX線で縦断追跡された2,193名（基準インプラント2,022本＋追跡期間中の新規埋入7,352本）の区間別実測データです。'
              : '2006년부터 2026년까지 최소 3년에서 최장 20.37년간 파노라마 방사선 영상으로 직접 추적 검증된 고유 환자 2,193명(기준 임플란트 2,022개 + 추적 중 신규 식립 7,352개)의 구간별 실측 데이터입니다.'}
          </p>
          <div className="ws20-table-wrap">
            <table className="ws20-table">
              <thead>
                <tr>
                  <th>{isJa ? '追跡期間' : '추적 기간'}</th>
                  <th className="num">{isJa ? '検証患者数' : '검증 환자 수'}</th>
                  <th className="num">{isJa ? '基準(T0)本数' : '기준(T0) 임플란트'}</th>
                  <th className="num">{isJa ? '良好維持' : '온전 유지'}</th>
                  <th className="num">{isJa ? '確認脱落' : '확인 탈락'}</th>
                  <th className="num">{isJa ? '実測維持率' : '방사선 유지율'}</th>
                  <th className="num">{isJa ? '骨安定率(<2mm)' : '변연골 안정률(<2mm)'}</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>{isJa ? '3〜5年追跡' : '3~5년 추적'}</td>
                  <td className="num">476</td>
                  <td className="num">742</td>
                  <td className="num">730</td>
                  <td className="num">12</td>
                  <td className="num">98.38%</td>
                  <td className="num">98.38%</td>
                </tr>
                <tr>
                  <td>{isJa ? '5〜10年追跡' : '5~10년 추적'}</td>
                  <td className="num">540</td>
                  <td className="num">594</td>
                  <td className="num">582</td>
                  <td className="num">12</td>
                  <td className="num">97.98%</td>
                  <td className="num">97.64%</td>
                </tr>
                <tr>
                  <td>{isJa ? '10〜15年追跡' : '10~15년 추적'}</td>
                  <td className="num">833</td>
                  <td className="num">436</td>
                  <td className="num">427</td>
                  <td className="num">9</td>
                  <td className="num">97.94%</td>
                  <td className="num">97.94%</td>
                </tr>
                <tr>
                  <td>{isJa ? '15〜18年追跡' : '15~18년 추적'}</td>
                  <td className="num">256</td>
                  <td className="num">134</td>
                  <td className="num">130</td>
                  <td className="num">4</td>
                  <td className="num">97.01%</td>
                  <td className="num">97.01%</td>
                </tr>
                <tr>
                  <td>{isJa ? '18〜20.37年追跡' : '18~20.37년 추적'}</td>
                  <td className="num">88</td>
                  <td className="num">116</td>
                  <td className="num">109</td>
                  <td className="num">7</td>
                  <td className="num">93.97%</td>
                  <td className="num">93.97%</td>
                </tr>
                <tr className="ws20-highlight-row">
                  <td>{isJa ? '15年以上 全体（15〜20.37年）' : '15년 이상 전체 (15~20.37년)'}</td>
                  <td className="num">344</td>
                  <td className="num">250</td>
                  <td className="num">239</td>
                  <td className="num">11</td>
                  <td className="num">95.60%</td>
                  <td className="num">95.60%</td>
                </tr>
              </tbody>
            </table>
          </div>

          <figure className="ws20-figure">
            <img
              src="/images/implant-survival-20yr-km.png"
              alt={
                isJa
                  ? 'ホワイトスタイル歯科医院 20年間（2006〜2026年）インプラント累積生存率カプラン・マイヤー曲線'
                  : '화이트스타일치과의원 20년(2006~2026) 방사선 검증 임플란트 누적 생존율 Kaplan-Meier 곡선'
              }
              width={1050}
              height={580}
              loading="lazy"
            />
            <figcaption>
              {isJa
                ? '図1. 2006〜2026年 統合縦断コホート（基準2,022本）の累積生存曲線。10年96.61%（95% CI 95.31〜97.55%）、15〜20年96.46%（95% CI 95.13〜97.43%）。'
                : '그림 1. 2006~2026년 통합 종단 방사선 코호트(기준 2,022개) 누적 생존곡선. 10년 96.61%(95% CI 95.31~97.55%), 15~20년 96.46%(95% CI 95.13~97.43%).'}
            </figcaption>
          </figure>
        </section>

        <section className="ws20-section" aria-labelledby="ws20-sim-title">
          <h2 id="ws20-sim-title" className="ws20-h2">
            {isJa
              ? '2. 年齢・追跡期間別 インプラント長期安定性＆残存歯リスク予測シミュレーター'
              : '2. 내 연령·추적기간 맞춤 임플란트 장기 안정성 및 자연치아 보존 시뮬레이터'}
          </h2>
          <p className="ws20-p">
            {isJa
              ? '本院の2016〜2026年大規模縦断検証（4,256本）と20,034件の年齢別抜歯疫学データに基づき、ご自身の年代に該当する実測臨床指標をご確認いただけます。'
              : '본원의 2016~2026년 대단위 종단 검증(4,256개)과 20,034건의 연령별 치아 상실 역학 데이터를 바탕으로, 내 연령대에 해당하는 실제 임상 지표와 주의 치아를 바로 확인해 보세요.'}
          </p>

          <div className="ws20-sim-controls">
            <div>
              <div className="ws20-kpi-label">{isJa ? '年齢帯を選択' : '연령대 선택'}</div>
              <div className="ws20-chip-row" role="group" aria-label={isJa ? '年齢帯選択' : '연령대 선택'}>
                {(Object.keys(AGE_PROFILES) as AgeKey[]).map((k) => (
                  <button
                    key={k}
                    type="button"
                    className="ws20-chip"
                    aria-pressed={age === k}
                    onClick={() => setAge(k)}
                  >
                    {isJa ? AGE_PROFILES[k].labelJa : AGE_PROFILES[k].labelKo}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="ws20-kpi-label">{isJa ? '確認したい追跡期間' : '확인할 추적 기간'}</div>
              <div className="ws20-chip-row" role="group" aria-label={isJa ? '追跡期間選択' : '추적 기간 선택'}>
                {(Object.keys(HORIZON_DATA) as HorizonKey[]).map((hk) => (
                  <button
                    key={hk}
                    type="button"
                    className="ws20-chip"
                    aria-pressed={horizon === hk}
                    onClick={() => setHorizon(hk)}
                  >
                    {isJa ? HORIZON_DATA[hk].labelJa : HORIZON_DATA[hk].labelKo}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="ws20-kpi-label">{isJa ? '定期メンテナンス（3・6・12か月リコール）' : '정기 유지관리 (3·6·12개월 리콜)'}</div>
              <div className="ws20-chip-row">
                <button
                  type="button"
                  className="ws20-chip"
                  aria-pressed={regularRecall}
                  onClick={() => setRegularRecall(true)}
                >
                  {isJa ? '定期メンテナンス実施（推奨）' : '정기 리콜·스케일링 시행 (권장)'}
                </button>
                <button
                  type="button"
                  className="ws20-chip"
                  aria-pressed={!regularRecall}
                  onClick={() => setRegularRecall(false)}
                >
                  {isJa ? '症状がある時のみ来院' : '불편할 때만 비정기 내원'}
                </button>
              </div>
            </div>
          </div>

          <div className="ws20-sim-result" aria-live="polite">
            <div className="ws20-sim-grid">
              <div>
                <div className="ws20-kpi-label">
                  {isJa
                    ? `${profile.labelJa} 実測維持率（n=${profile.sampleN.toLocaleString()}本）`
                    : `${profile.labelKo} 방사선 실측 유지율 (n=${profile.sampleN.toLocaleString()}개)`}
                </div>
                <div className="ws20-kpi-val">{profile.retention}</div>
                <div className="ws20-kpi-sub">
                  {isJa ? `辺縁骨安定率（<2mm）：${profile.mblStable}` : `변연골 안정률(<2mm): ${profile.mblStable}`}
                </div>
              </div>
              <div>
                <div className="ws20-kpi-label">{isJa ? '選択期間の院内実測指標' : '선택 기간 본원 실측 지표'}</div>
                <div className="ws20-kpi-val ws20-kpi-val-compact">
                  {hInfo.rate}
                </div>
                <div className="ws20-kpi-sub">{isJa ? hInfo.cohortJa : hInfo.cohortKo}</div>
              </div>
            </div>
            <p className="ws20-p-strong">
              <strong>{isJa ? '同年代で喪失リスクが高い天然歯：' : '동일 연령대 최다 상실 주의 치아: '}</strong>
              {isJa ? profile.topTeethJa : profile.topTeethKo}
            </p>
            <p className="ws20-p">
              {isJa ? profile.adviceJa : profile.adviceKo}
            </p>
            <p className="ws20-p-note">
              {regularRecall
                ? isJa
                  ? '本院の1年ランドマーク解析（保険完全登録）では、年1回以上の定期メンテナンス群は10年累積生存率97.78%（失敗率1.50件/1,000本年）を記録し、定期検診未受診群（97.02%・2.55件/1,000本年）に比べ失敗率が約41%低い結果が確認されています。'
                  : '본원 1년 랜드마크 실측 분석(건강보험 완전등록)에서 연 1회 정기 리콜군은 10년 누적 생존율 97.78%(실패율 1.50건/1,000임플란트년)를 기록해, 미내원군(97.02% · 2.55건/1,000임플란트년) 대비 실패율이 약 41% 낮았습니다.'
                : isJa
                  ? '定期検診を受けない場合、1年ランドマーク解析で失敗率が年1回定期検診群の約1.70倍（2.55 vs 1.50件/1,000本年）、全登録コホート10年生存率も92.89%（定期検診群96.21%）へ低下する傾向が確認されました。3・6・12か月リコールを強く推奨します。'
                  : '정기 리콜 미내원군은 1년 랜드마크 분석에서 연 1회 리콜군 대비 실패율이 1.70배(2.55 vs 1.50건/1,000임플란트년) 높았고, 전체 등록 10년 생존율도 92.89%(연 1회 리콜군 96.21%)로 낮아졌습니다. 치주과 전문의 협진 3·6·12개월 정기 리콜을 강력히 권장합니다.'}
            </p>
          </div>
        </section>

        <section className="ws20-section" aria-labelledby="ws20-demo-title">
          <h2 id="ws20-demo-title" className="ws20-h2">
            {isJa
              ? '3. 性別（男性・女性）および韓国・日本の本院実測データ比較（31,715名解析）'
              : '3. 성별(남성 vs 여성) 및 한국 vs 일본 본원 실측 코호트 비교 (총 31,715명 분석)'}
          </h2>
          <p className="ws20-p">
            {isJa
              ? '本院の非識別化診療記録31,715名（女性15,875名・男性14,571名／韓国人27,328名・日本人3,069名）およびインプラント登録2,634本の実測解析結果を、国際査読根拠（PMC11856851・BMJ Open 2018 PMC6278802）と併せて公開します。'
              : '본원 비식별 진료 코호트 총 31,715명(여성 15,875명 · 남성 14,571명 / 한국인 27,328명 · 일본인 3,069명)과 임플란트 2,634개 · 발치 18,309건의 자체 실측 결과를 국제 동료심사 근거(PMC11856851 · BMJ Open 2018 PMC6278802)와 함께 공개합니다.'}
          </p>

          <div className="ws20-table-wrap">
            <table className="ws20-table">
              <thead>
                <tr>
                  <th>{isJa ? '比較区分' : '비교 구분'}</th>
                  <th>{isJa ? 'ホワイトスタイル歯科 実測コホート結果' : '화이트스타일치과 자체 실측 코호트 결과'}</th>
                  <th>{isJa ? '国際査読根拠・オーダーメイド対策' : '국제 학술 근거 및 맞춤 협진 프로토콜'}</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>{isJa ? '男性患者' : '남성 환자'}</strong></td>
                  <td>
                    {isJa
                      ? '保険完全登録（n=624本）5年98.64%・10年95.81%（4.43件/1,000本年、女性の1.90倍）。全登録（n=1,700本）10年89.50%。大臼歯抜歯（46番451件・47番445件・37番437件）が女性の1.63〜1.89倍に集中。'
                      : '건강보험 완전등록(n=624개) 5년 98.64% · 10년 95.81%(4.43건/1,000임플란트년, 여성의 1.90배). 전체 등록(n=1,700개) 10년 89.50%. 어금니 상실(46번 451건 · 47번 445건 · 37번 437건)이 여성보다 1.63~1.89배 높음.'}
                  </td>
                  <td>
                    {isJa
                      ? '大規模レジストリ（PMC11856851）男性脱落リスクRR 1.21と一致。3D CT咬合分散カスタムアバットメント＋歯周科専門医3・6・12か月集中リコール。'
                      : '대규모 레지스트리(PMC11856851) 남성 위험비 RR 1.21과 정확히 일치. 3D CT 교합 분산 맞춤형 지대주 및 치주과 전문의 3·6·12개월 금연·주위염 집중 리콜.'}
                  </td>
                </tr>
                <tr>
                  <td><strong>{isJa ? '女性患者' : '여성 환자'}</strong></td>
                  <td>
                    {isJa
                      ? '保険完全登録（n=410本）5年98.41%・10年98.41%（2.33件/1,000本年）で5年以降も極めて安定。全登録（n=934本）10年93.18%（男性より+3.68%p）。親知らず予防抜歯は多い一方、大臼歯喪失は男性より大幅に少傾向。'
                      : '건강보험 완전등록(n=410개) 5년 98.41% · 10년 98.41%(2.33건/1,000임플란트년)로 5년 이후에도 탁월한 안정성 유지. 전체 등록(n=934개) 10년 93.18%(남성 대비 +3.68%p). 사랑니 예방 발치는 많으나 어금니 상실은 크게 낮음.'}
                  </td>
                  <td>
                    {isJa
                      ? '50〜60代閉経後の骨密度変化と薄い前歯部唇側骨（BMC Oral Health 2021）に配慮した低侵襲埋入と軟組織マネジメント。本院矯正アーカイブ（1,976名）では女性72.1%。'
                      : '50~60대 폐경기 골밀도·복용약 문진 및 얇은 전치부 협측 피질골(BMC Oral Health 2021)을 보존하는 최소 침습 식립. 본원 교정 코호트(1,976명) 여성 72.1%.'}
                  </td>
                </tr>
                <tr>
                  <td><strong>{isJa ? '韓国患者（27,328名）' : '한국 환자 (27,328명)'}</strong></td>
                  <td>
                    {isJa
                      ? '登録インプラント2,498本（1,056名）：全登録1年97.11%・5年93.45%・10年90.23%（保険完全登録10年95.76%）。抜歯TOP10は親知らず4本＋すべて上下大臼歯（46・37・47・26・16・27）で構成。'
                      : '등록 임플란트 2,498개(1,056명): 전체 1년 97.11% · 5년 93.45% · 10년 90.23%(건강보험 완전등록 10년 95.76%). 발치 TOP 10은 사랑니 4개 외 100% 상·하악 어금니(46·37·47·26·16·27)로 집중.'}
                  </td>
                  <td>
                    {isJa
                      ? '満65歳公的保険インプラント（30%負担）と年1回保険スケーリング普及（BMJ Open 2018韓国CPI≥3有病率31.4%）。院内即時保険登録・HIRA基準透明案内。'
                      : '만 65세 건강보험 임플란트(30%) · 연 1회 보험 스케일링(BMJ Open 한국 치주 유병률 31.4%). 원내 즉시 보험 등록 · 심평원 투명 수가 · 3인 협진 재수술 대응.'}
                  </td>
                </tr>
                <tr>
                  <td><strong>{isJa ? '日本患者（3,069名）' : '일본 환자 (3,069명)'}</strong></td>
                  <td>
                    {isJa
                      ? '登録インプラント127本（56名・265.1本年）：1〜10年観測生存率98.77%（3.77件/1,000本年、海外帰国による右側打切りバイアス考慮）。抜歯TOP10に上顎第1小臼歯（24番・52件、全体7位）がランクインし、矯正・審美需要の高さを実証。'
                      : '등록 임플란트 127개(56명 · 265.1임플란트년): 1~10년 관측 생존율 98.77%(3.77건/1,000임플란트년, 해외 귀국 후 미재내원 우측절단 특성 병기). 발치 TOP 10에 상악 제1소구치(24번 · 52건, 7위)가 포함되어 교정·심미 수요 비중이 뚜렷함.'}
                  </td>
                  <td>
                    {isJa
                      ? '日本はインプラント・矯正・ラミネートが原則自費（BMJ Open日本CPI≥3有病率42.1%）。専任日本語通訳3名常駐（+82-10-3046-5010 / LINE: whitestyle1）による最短2〜4回渡韓と帰国後LINEフォロー。'
                      : '일본은 임플란트·교정·라미네이트 자비진료 중심(BMJ Open 일본 치주 유병률 42.1%, 8020 예방 문화). 일본어 전담 통역 3명(+82-10-3046-5010 / LINE: whitestyle1) · 최단 2~4회 단기 방한 설계.'}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="ws20-section" aria-labelledby="ws20-perio-recall-title">
          <h2 id="ws20-perio-recall-title" className="ws20-h2">
            {isJa
              ? '4. 歯周予防管理・6か月／1年定期フォローアップ（リコール）臨床効用性の実測検証'
              : '4. 치주 예방치료 및 6개월·1년 주기적 팔로우업(리콜) 임상 효용성 실측 검증'}
          </h2>
          <p className="ws20-p">
            {isJa
              ? '「歯周スケーリングや6か月・1年ごとの定期検診が実際に天然歯とインプラントをどれだけ守るのか」を、2年以上継続追跡された成人コホート（親知らずおよび初診90日以内の抜歯を除外）とインプラント1年ランドマーク生存解析で定量検証しました。また、本院で神経治療（根管治療）を行った天然歯5,586本のうち5,163本が抜歯されず保存され、92.43%の天然歯保存率を確認しています。'
              : '정기적인 치주 관리(스케일링)와 6개월·1년 주기적 팔로우업이 실제로 자연치아와 임플란트 수명을 얼마나 지켜주는지, 2년 이상 장기 추적된 성인 코호트(사랑니 및 초진 90일 내 발치 제외)와 임플란트 1년 랜드마크 생존분석으로 실측 검증했습니다. 아울러 본원 신경치료 치아 5,586개 중 5,163개가 발치 없이 보존되어 92.43%의 자연치아 유지율을 기록했습니다.'}
          </p>

          <div className="ws20-table-wrap">
            <table className="ws20-table">
              <thead>
                <tr>
                  <th>{isJa ? '検証領域・比較群' : '검증 영역 · 비교군'}</th>
                  <th className="num">{isJa ? '対象規模' : '검증 규모'}</th>
                  <th className="num">{isJa ? '主要臨床成績' : '핵심 임상 성적'}</th>
                  <th className="num">{isJa ? '1,000人年／本年あたり発生率' : '1,000인년·임플란트년당 발생률'}</th>
                  <th>{isJa ? '臨床的意義' : '임상적 효용성 요약'}</th>
                </tr>
              </thead>
              <tbody>
                <tr className="ws20-highlight-row">
                  <td><strong>{isJa ? 'インプラント定期リコール（年1回・保険完全登録）' : '임플란트 연 1회 정기 리콜 (건강보험 완전등록)'}</strong></td>
                  <td className="num">n=182</td>
                  <td className="num">{isJa ? '3年100%・5年100%・10年97.78%' : '3년 100% · 5년 100% · 10년 97.78%'}</td>
                  <td className="num">{isJa ? '1.50（最低）' : '1.50 (최저)'}</td>
                  <td>{isJa ? '未受診群（2.55）比で失敗率を約41%低減' : '미내원군(2.55) 대비 장기 실패율 약 41% 감소'}</td>
                </tr>
                <tr>
                  <td>{isJa ? 'インプラント6か月集中リコール（保険完全登録）' : '임플란트 6개월 집중 리콜 (건강보험 완전등록)'}</td>
                  <td className="num">n=179</td>
                  <td className="num">{isJa ? '3年100%・5年98.36%' : '3년 100% · 5년 98.36%'}</td>
                  <td className="num">2.38</td>
                  <td>{isJa ? '歯周リスク高群でも5年98%超の高水準維持' : '치주 고위험군 포함에도 5년 98% 이상 안정 유지'}</td>
                </tr>
                <tr>
                  <td>{isJa ? 'インプラント定期リコール未受診（保険完全登録）' : '임플란트 정기 리콜 미내원 (건강보험 완전등록)'}</td>
                  <td className="num">n=416</td>
                  <td className="num">{isJa ? '5年99.34%・10年97.02%' : '5년 99.34% · 10년 97.02%'}</td>
                  <td className="num">2.55</td>
                  <td>{isJa ? '年1回定期検診群比で失敗率が1.70倍に上昇' : '연 1회 리콜군 대비 실패율 1.70배 상승'}</td>
                </tr>
                <tr className="ws20-highlight-row">
                  <td><strong>{isJa ? '全登録インプラント 年1回定期リコール vs 未受診' : '전체 등록 임플란트 연 1회 리콜 vs 미내원'}</strong></td>
                  <td className="num">378 vs 616</td>
                  <td className="num">{isJa ? '10年 96.21% vs 92.89%' : '10년 96.21% vs 92.89%'}</td>
                  <td className="num">5.75 vs 7.79</td>
                  <td>{isJa ? '10年生存率+3.32%p向上・失敗率26.2%減少' : '10년 생존율 +3.32%p 상승 · 실패율 26.2% 감소'}</td>
                </tr>
                <tr>
                  <td><strong>{isJa ? '40代 定期スケーリング vs 不定期スケーリング' : '40대 정기 스케일링 예방군 vs 간헐 스케일링'}</strong></td>
                  <td className="num">83 vs 309</td>
                  <td className="num">{isJa ? '無抜歯保存 80.72% vs 57.28%' : '무발치 보존 80.72% vs 57.28%'}</td>
                  <td className="num">93.31 vs 140.99</td>
                  <td>{isJa ? '人年補正後の抜歯リスク33.8%大幅減少（+23.4%p）' : '인년 보정 발치율 33.8% 급감 (무발치 +23.4%p)'}</td>
                </tr>
                <tr>
                  <td><strong>{isJa ? '50代 定期スケーリング vs 不定期スケーリング' : '50대 정기 스케일링 예방군 vs 간헐 스케일링'}</strong></td>
                  <td className="num">107 vs 301</td>
                  <td className="num">{isJa ? '無抜歯保存 63.55% vs 50.83%' : '무발치 보존 63.55% vs 50.83%'}</td>
                  <td className="num">161.36 vs 187.50</td>
                  <td>{isJa ? '50代6か月リコールは12か月比+7.8%p（48.15% vs 40.38%）' : '50대 6개월 리콜은 12개월 대비 +7.8%p (48.15% vs 40.38%)'}</td>
                </tr>
                <tr>
                  <td><strong>{isJa ? '60代 定期スケーリング vs 不定期スケーリング' : '60대 정기 스케일링 예방군 vs 간헐 스케일링'}</strong></td>
                  <td className="num">80 vs 190</td>
                  <td className="num">{isJa ? '無抜歯保存 66.25% vs 47.37%' : '무발치 보존 66.25% vs 47.37%'}</td>
                  <td className="num">155.41 vs 199.92</td>
                  <td>{isJa ? '人年補正後の抜歯リスク22.3%減少（+18.9%p）' : '인년 보정 발치율 22.3% 감소 (무발치 +18.9%p)'}</td>
                </tr>
                <tr>
                  <td>{isJa ? '本院 神経治療（根管治療）天然歯保存率' : '본원 신경치료 자연치아 보존율'}</td>
                  <td className="num">5,586</td>
                  <td className="num">{isJa ? '天然歯保存率 92.43%' : '자연치아 보존율 92.43%'}</td>
                  <td className="num">{isJa ? '抜歯423本' : '발치 423개'}</td>
                  <td>{isJa ? '抜歯前の精密根管保存原則を実測で証明' : '무분별한 발치 대신 자연치아 보존 원칙 실증'}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="ws20-section" aria-labelledby="ws20-method-title">
          <h2 id="ws20-method-title" className="ws20-h2">
            {isJa ? '5. 研究方法論・個人情報保護および解釈上の留意点（透明性開示）' : '5. 연구 방법론 · 비식별 보안 및 해석상 유의사항 (투명 공개)'}
          </h2>
          <div className="ws20-note-box">
            <p>
              <strong>{isJa ? '① 2つの独立コホートの併記原則：' : '① 두 독립 코호트 병기 원칙: '}</strong>
              {isJa
                ? '保険完全登録コホート（n=1,134本、5年97.56%・10年95.76%）は初期0〜1年の骨結合失敗を100%含む厳格な累積生存率です。一方、パノラマX線縦断コホート（2,193名、3〜20.37年）は3年以上継続して経過観察パノラマを撮影された患者様を対象としており、初期離脱を除く長期機能維持率・辺縁骨安定率（MBL 2mm未満）を評価しています。'
                : '건강보험 완전등록 코호트(n=1,134개, 5년 97.56% · 10년 95.76%)는 식립 직후 0~1년 초기 골유착 실패까지 100% 포함한 엄격한 누적 생존율입니다. 반면 파노라마 종단 검증 코호트(2,193명, 3~20.37년)는 3년 이상 경과 파노라마를 촬영한 재내원 환자를 대상으로 하며, 초기 이탈 이후의 장기 기능 유지율과 변연골 안정률(MBL 2mm 미만)을 정밀 평가합니다.'}
            </p>
            <p>
              <strong>{isJa ? '② 厳格な匿名化とプライバシー保護：' : '② 비식별 익명화 및 개인정보 보호: '}</strong>
              {isJa
                ? 'すべての解析は個人識別情報（氏名・住民番号・連絡先・画像内テキスト）を完全に除去した非識別データおよびk-匿名性（セル当たり5件以上）基準のもとで実施されました。'
                : '모든 통계와 영상 검증은 환자 실명·주민번호·연락처·영상 내 식별 문구를 완전히 제거한 비식별 데이터 및 k-익명성(최소 5건 이상 집계) 원칙 하에 수행되었습니다.'}
            </p>
            <p>
              <strong>{isJa ? '③ 適応による交絡と海外右側打切りの透明開示：' : '③ 기저 치주 중증도 교란 및 해외 우측절단 투명 고지: '}</strong>
              {isJa
                ? '進行した歯周炎の患者様ほど6か月間隔などの集中的な治療・リコールを受ける傾向（適応による交絡）があるため、歯周予防効果は同年代の定期スケーリング群と不定期群の人年補正率、および1年ランドマーク生存解析で評価しています。また日本人インプラント群（n=127本・98.77%）には海外在住に伴う未再来院（右側打切り）の可能性が含まれることを明示します。'
                : '이미 중증 치주염이 진행된 환자일수록 6개월 집중 치주치료·리콜 대상이 되는 임상적 교란(Confounding by indication)이 존재하므로, 예방 효과는 동일 연령대 정기 vs 간헐 스케일링의 1,000인년당 보정 발치율과 1년 랜드마크 생존분석으로 평가했습니다. 또한 일본인 임플란트 코호트(n=127개 · 98.77%)는 해외 거주 특성상 지연 합병증의 미재내원(우측절단) 가능성을 투명하게 병기합니다.'}
            </p>
            <p>
              <strong>{isJa ? '④ 個人差のご案内：' : '④ 개인별 예후 안내: '}</strong>
              {isJa
                ? 'インプラントの長期予後は残存骨量、喫煙、糖尿病などの全身状態、噛み合わせ、定期メンテナンス受診頻度により個人差が生じます。3D CT精密診断を通じて個別の治療計画をご案内します。'
                : '임플란트 장기 예후는 잔존 치조골 상태, 흡연, 당뇨 등 전신질환, 교합력, 정기 검진 여부에 따라 개인차가 발생하므로 3D CT 정밀 진단 후 맞춤 계획을 수립합니다.'}
            </p>
          </div>

          <aside className="ws20-ip-box" aria-label={isJa ? '知的財産権および引用規定' : '지적재산권 및 인용 규정'}>
            <div className="ws20-ip-title">
              {isJa
                ? '知的財産権および引用・出典明記の義務について'
                : '지적재산권 귀속 및 인용·출처 표기 의무 고지'}
            </div>
            <p>
              {isJa
                ? '本コホート資料・臨床統計・解析結果および図表に関する一切の知的財産権はホワイトスタイル歯科医院（WhiteStyle Dental Clinic）に帰属します。本院のコホート資料および結果を引用・抜粋・使用される場合は、必ずホワイトスタイル歯科医院の知的財産権および出典であることを明確に表示しなければならず、無断転載・盗用・出典無記載などこれに違反した場合、関連法令に基づき厳正な法的措置を講じます。'
                : '본 코호트 자료·임상 통계·분석 결과 및 시각화 자료의 모든 지적재산권은 화이트스타일치과의원(WhiteStyle Dental Clinic)에 귀속됩니다. 본원의 코호트 자료와 결과를 인용·발췌·가공 또는 사용할 경우 반드시 화이트스타일치과의원의 지적재산권 및 출처임을 명확히 밝혀야 하며, 무단 복제·도용·출처 누락 등 이를 위반할 시 저작권법 및 부정경쟁방지법 등 관련 법령에 따라 민·형사상 의법 조치합니다.'}
            </p>
          </aside>

          <div className="ws20-cta-row">
            {isJa ? (
              <>
                <a
                  href="https://line.me/ti/p/~whitestyle1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ws20-btn ws20-btn-primary"
                >
                  LINE 日本語直通相談 (ID: whitestyle1)
                </a>
                <a href="tel:+821030465010" className="ws20-btn ws20-btn-secondary">
                  日本語通訳スタッフ直通電話 (+82-10-3046-5010)
                </a>
                <Link href="/ja/implant" className="ws20-btn ws20-btn-outline">
                  3D CT短期集中インプラント詳細を見る
                </Link>
                <Link href="/whitebook/ja/tooth-mortality-atlas" className="ws20-btn ws20-btn-outline">
                  年代別 歯の喪失TOP10マップ (20,034件)
                </Link>
              </>
            ) : (
              <>
                <a
                  href="https://booking.naver.com/booking/13/bizes/265482"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ws20-btn ws20-btn-primary"
                >
                  네이버 빠른 예약 (1분 완료)
                </a>
                <a href="tel:15777287" className="ws20-btn ws20-btn-secondary">
                  대표전화 상담 (1577-7287 / 02-569-7528)
                </a>
                <Link href="/treatments/implant" className="ws20-btn ws20-btn-outline">
                  3인 원장단 임플란트 협진 시스템 보기
                </Link>
                <Link href="/whitebook/tooth-mortality-atlas" className="ws20-btn ws20-btn-outline">
                  연령별 치아 상실 TOP 10 지도 (20,034건)
                </Link>
              </>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
