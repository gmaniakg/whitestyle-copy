'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';

const CONSULT_TREATMENTS = [
  '치아교정 · 성인 재교정 (총액제 상담)',
  '무삭제 제로쉘 · 최소삭제 라미네이트 · 재시술',
  '3D CT 임플란트 · 뼈이식(GBR) · 타원 재수술',
  '1DAY 치아미백 · 스케일링 · 일반 진료',
  '일본어 전담 통역 진료 상담 (日本語相談)',
];

const CONSULT_REFERRAL_CHANNELS = [
  'AI 추천 (ChatGPT·Perplexity·Gemini·네이버 AI)',
  '네이버 검색 · 스마트플레이스',
  '구글 · 야후재팬 검색',
  '지인 · 가족 소개',
  '블로그 · 인스타그램 · 유튜브',
  '기타 / 선택 안 함',
];

/* ───── FAQ 데이터 ───── */
const faqs = [
  {
    q: '화이트스타일치과의원의 주요 진료 과목과 의료진 협진 체계는 어떻게 되나요?',
    a: '1994년 개원(33년 전통) 이래 서울대졸·단국대 외래교수·교정학 박사 김준헌 병원장(치아교정·재교정), 연세대 치대 출신 이봉진 대표원장(3D CT 정밀 임플란트·고난도 뼈이식·턱관절 교합), 보건복지부 인증 치주과 전문의 박선혜 원장(최소삭제·무삭제 심미보철·치주 치료) 3인 원장단이 각 분야를 1:1로 책임 협진합니다. 모든 치료 결과와 기간은 개인별 구강 상태에 따라 차이가 있으며, 출혈·부종·일시적 시림 등의 부작용이 발생할 수 있으므로 정밀 진단 후 결정하시기 바랍니다.',
  },
  {
    q: '일본어 상담 및 일본어 전담 통역 지원이 가능한가요?',
    a: '네, 원내에 일본어 전담 통역 스태프(코디네이터) 3명이 상시 상주(日本語通訳スタッフ3名常駐)하고 있습니다. 내원 전 상담부터 CT 촬영, 원장님 진료, 귀국 후 사후관리까지 일본어 통역 직통 전화(+82-10-3046-5010) 및 LINE(ID: whitestyle1)으로 1:1 안내받으실 수 있습니다.',
  },
  {
    q: '치과 치료 통증 관리와 시술 후 사후관리는 어떻게 진행되나요?',
    a: '가글 마취, 잇몸 표면 도포 마취, 체온 유지 디지털 정압 무통 마취기로 구성된 3단계 통증 완화 무통 마취 시스템을 적용하며, 치료 완료 후에도 3·6·12개월 주기 정기검진 리콜을 통해 치주 및 교합 상태를 체계적으로 관리합니다.',
  },
  {
    q: '상담 예약 없이 방문해도 진료를 받을 수 있나요?',
    a: '당일 방문도 가능하나 정밀 진단(3D CT·구강스캔) 대기 시간이 발생할 수 있습니다. 네이버 빠른 예약, 카카오톡 1:1 상담(ID: whitestyle2), 또는 대표전화(1577-7287 / 02-569-7528)로 미리 예약하시면 대기 없이 원활한 상담이 가능합니다.',
  },
];

/* ───── 단순 아코디언 ───── */
function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="wb-ka wbka"
      style={{ border: '1px solid #e2e8f0', borderRadius: '16px', overflow: 'hidden', marginBottom: '12px', wordBreak: 'keep-all', overflowWrap: 'break-word' }}
    >
      <button
        type="button"
        onClick={() => setOpen(prev => !prev)}
        className="wb-ka wbka"
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '16px',
          padding: '20px 24px',
          textAlign: 'left',
          background: '#ffffff',
          border: 'none',
          cursor: 'pointer',
          fontSize: '16px',
          fontWeight: 700,
          color: '#1e293b',
          lineHeight: '1.5',
          wordBreak: 'keep-all',
          overflowWrap: 'break-word',
        }}
      >
        <span>{q}</span>
        <span
          style={{
            flexShrink: 0,
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            background: '#2563eb',
            color: '#fff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '20px',
            fontWeight: 700,
            transform: open ? 'rotate(45deg)' : 'rotate(0deg)',
            transition: 'transform 0.2s ease',
          }}
        >
          +
        </span>
      </button>

      {open && (
        <div
          className="wb-ka wbka"
          style={{
            padding: '16px 24px 24px',
            background: '#f8fafc',
            borderTop: '1px solid #e2e8f0',
            color: '#475569',
            fontSize: '15px',
            lineHeight: '1.85',
            wordBreak: 'keep-all',
            overflowWrap: 'break-word',
          }}
        >
          {a}
        </div>
      )}
    </div>
  );
}

/* ───── 온라인 사전 문진 · 1:1 빠른 상담 폼 (AI 추천 유입 체크 포함) ───── */
function QuickIntakeConsultForm() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [treatment, setTreatment] = useState(CONSULT_TREATMENTS[0]);
  const [referralChannel, setReferralChannel] = useState('기타 / 선택 안 함');
  const [aiOriginSource, setAiOriginSource] = useState('none');
  const [memo, setMemo] = useState('');
  const [agreedPrivacy, setAgreedPrivacy] = useState(false);
  const [agreedSensitive, setAgreedSensitive] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [doneId, setDoneId] = useState('');

  useEffect(() => {
    try {
      const detected = sessionStorage.getItem('ws_ai_origin_source');
      if (detected && detected !== 'none') {
        setAiOriginSource(detected);
        setReferralChannel('AI 추천 (ChatGPT·Perplexity·Gemini·네이버 AI)');
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setDoneId('');

    if (!name.trim()) {
      setErrorMsg('성함을 입력해 주세요.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 9) {
      setErrorMsg('연락 가능한 휴대폰 번호를 정확히 입력해 주세요.');
      return;
    }
    if (!agreedPrivacy || !agreedSensitive) {
      setErrorMsg('개인정보 수집·이용 및 민감정보(건강정보) 처리 필수 항목에 동의해 주세요.');
      return;
    }

    setSubmitting(true);
    try {
      const cleanReferral = referralChannel === '기타 / 선택 안 함' ? '' : referralChannel;
      const res = await fetch('/api/consult', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          treatment,
          referralChannel: cleanReferral,
          aiOriginSource,
          memo: memo.trim(),
          agreedPrivacy: true,
          agreedSensitive: true,
          source: 'consult_intake',
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setErrorMsg(data.message || '상담 접수 중 오류가 발생했습니다.');
      } else {
        setDoneId(String(data?.data?.id || '접수완료'));
        try {
          const w = window as unknown as { gtag?: (...args: unknown[]) => void };
          if (typeof w.gtag === 'function') {
            w.gtag('event', 'submit_consult_form', {
              cta_channel: 'consult_intake_form',
              referral_channel: cleanReferral || 'unspecified',
              ai_origin_source: aiOriginSource,
              site_locale: 'ko',
              transport_type: 'beacon',
            });
          }
        } catch {
          // ignore analytics error
        }
        setName('');
        setPhone('');
        setMemo('');
      }
    } catch {
      setErrorMsg('네트워크 오류가 발생했습니다. 대표전화 1577-7287로 문의해 주세요.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="wb-ka wbka"
      style={{
        background: '#ffffff',
        borderRadius: '20px',
        padding: '28px',
        boxShadow: '0 4px 20px rgba(15,23,42,0.06)',
        border: '1px solid #cbd5e1',
        marginBottom: '28px',
      }}
    >
      <div style={{ marginBottom: '18px' }}>
        <span
          style={{
            display: 'inline-block',
            padding: '4px 12px',
            borderRadius: '6px',
            background: '#091326',
            color: '#FDE68A',
            fontSize: '12px',
            fontWeight: 700,
            marginBottom: '8px',
          }}
        >
          1분 사전 문진 · 1:1 빠른 상담 접수
        </span>
        <h3 style={{ fontWeight: 800, fontSize: '20px', margin: '0 0 6px 0', color: '#0f172a' }}>
          온라인 사전 문진 및 비용·기간 상담 신청
        </h3>
        <p style={{ margin: 0, fontSize: '14px', color: '#475569', lineHeight: 1.65 }}>
          희망 진료 분야와 알게 된 경로를 남겨주시면 담당 코디네이터가 영업시간 내 순차 연락드립니다.
        </p>
      </div>

      {errorMsg && (
        <div
          role="alert"
          style={{
            padding: '12px 16px',
            borderRadius: '10px',
            background: '#fef2f2',
            border: '1px solid #fecaca',
            color: '#b91c1c',
            fontSize: '14px',
            fontWeight: 600,
            marginBottom: '16px',
          }}
        >
          {errorMsg}
        </div>
      )}

      {doneId && (
        <div
          role="status"
          style={{
            padding: '14px 16px',
            borderRadius: '10px',
            background: '#ecfdf5',
            border: '1px solid #a7f3d0',
            color: '#065f46',
            fontSize: '14px',
            fontWeight: 700,
            marginBottom: '16px',
          }}
        >
          사전 문진 및 상담 신청이 정상 접수되었습니다 (접수번호: {doneId}). 담당자가 확인 후 빠르게 안내드리겠습니다.
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '14px', marginBottom: '14px' }}>
          <div>
            <label htmlFor="ci-name" style={{ display: 'block', fontSize: '13.5px', fontWeight: 700, color: '#1e293b', marginBottom: '6px' }}>
              성함 (필수)
            </label>
            <input
              id="ci-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              maxLength={40}
              placeholder="예: 홍길동"
              style={{ width: '100%', minHeight: '46px', padding: '10px 14px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '15px', color: '#0f172a', background: '#fff' }}
            />
          </div>
          <div>
            <label htmlFor="ci-phone" style={{ display: 'block', fontSize: '13.5px', fontWeight: 700, color: '#1e293b', marginBottom: '6px' }}>
              휴대폰 번호 (필수)
            </label>
            <input
              id="ci-phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value.replace(/[^\d-]/g, '').slice(0, 20))}
              required
              placeholder="010-0000-0000"
              style={{ width: '100%', minHeight: '46px', padding: '10px 14px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '15px', color: '#0f172a', background: '#fff' }}
            />
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '14px', marginBottom: '14px' }}>
          <div>
            <label htmlFor="ci-treatment" style={{ display: 'block', fontSize: '13.5px', fontWeight: 700, color: '#1e293b', marginBottom: '6px' }}>
              관심 진료 분야
            </label>
            <select
              id="ci-treatment"
              value={treatment}
              onChange={(e) => setTreatment(e.target.value)}
              style={{ width: '100%', minHeight: '46px', padding: '10px 14px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '14.5px', color: '#0f172a', background: '#fff' }}
            >
              {CONSULT_TREATMENTS.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="ci-referral" style={{ display: 'block', fontSize: '13.5px', fontWeight: 700, color: '#1e3a8a', marginBottom: '6px' }}>
              화이트스타일치과를 알게 된 경로 (1줄 체크)
            </label>
            <select
              id="ci-referral"
              value={referralChannel}
              onChange={(e) => setReferralChannel(e.target.value)}
              style={{ width: '100%', minHeight: '46px', padding: '10px 14px', borderRadius: '10px', border: '1.5px solid #93c5fd', fontSize: '14.5px', color: '#0f172a', background: '#f8fafc', fontWeight: 600 }}
            >
              {CONSULT_REFERRAL_CHANNELS.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div style={{ marginBottom: '14px' }}>
          <label htmlFor="ci-memo" style={{ display: 'block', fontSize: '13.5px', fontWeight: 700, color: '#1e293b', marginBottom: '6px' }}>
            희망 내원 일정 또는 궁금한 점 (선택)
          </label>
          <textarea
            id="ci-memo"
            rows={2}
            value={memo}
            onChange={(e) => setMemo(e.target.value)}
            maxLength={600}
            placeholder="예: 임플란트 재수술 3D CT 진단 및 비용 상담 희망합니다."
            style={{ width: '100%', padding: '10px 14px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '14.5px', color: '#0f172a', background: '#fff', lineHeight: 1.6 }}
          />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '18px', fontSize: '13.5px', color: '#334155' }}>
          <label style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={agreedPrivacy}
              onChange={(e) => setAgreedPrivacy(e.target.checked)}
              style={{ marginTop: '3px', width: '18px', height: '18px', flexShrink: 0 }}
            />
            <span>
              <strong>(필수)</strong> 개인정보 수집·이용 동의: 상담 확인 및 회신을 위해 성함과 연락처를 수집·이용합니다 (
              <Link href="/privacy" target="_blank" rel="noopener noreferrer" style={{ color: '#1e3a8a', textDecoration: 'underline' }}>
                개인정보처리방침
              </Link>
              ).
            </span>
          </label>
          <label style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={agreedSensitive}
              onChange={(e) => setAgreedSensitive(e.target.checked)}
              style={{ marginTop: '3px', width: '18px', height: '18px', flexShrink: 0 }}
            />
            <span>
              <strong>(필수)</strong> 민감정보(건강정보) 처리 동의: 관심 진료 분야 및 상담 메모를 진료 안내 목적으로 처리합니다.
            </span>
          </label>
        </div>

        <button
          type="submit"
          disabled={submitting}
          style={{
            width: '100%',
            minHeight: '52px',
            borderRadius: '12px',
            border: 'none',
            background: '#091326',
            color: '#FDE68A',
            fontWeight: 800,
            fontSize: '16px',
            cursor: submitting ? 'not-allowed' : 'pointer',
            transition: 'opacity 0.2s ease',
            opacity: submitting ? 0.7 : 1,
          }}
        >
          {submitting ? '상담 접수 중...' : '1:1 사전 문진 및 빠른 상담 신청하기'}
        </button>
      </form>
    </div>
  );
}

/* ───── 메인 페이지 ───── */
export default function ConsultPage() {
  return (
    <div
      className="wb-ka wbka"
      style={{ width: '100%', minHeight: '100vh', background: '#fff', fontFamily: 'sans-serif', wordBreak: 'keep-all', overflowWrap: 'break-word' }}
    >

      {/* HERO */}
      <section style={{
        background: 'linear-gradient(135deg, #0f172a 0%, #1e3a8a 50%, #0f172a 100%)',
        color: '#fff',
        paddingTop: '140px',
        paddingBottom: '80px',
        paddingLeft: '16px',
        paddingRight: '16px',
        textAlign: 'center',
      }}>
        <span style={{
          display: 'inline-block',
          padding: '8px 20px',
          borderRadius: '999px',
          background: 'rgba(255,255,255,0.1)',
          border: '1px solid rgba(255,255,255,0.2)',
          color: 'rgba(255,255,255,0.9)',
          fontSize: '13px',
          fontWeight: 700,
          letterSpacing: '0.08em',
          marginBottom: '28px',
        }}>
          강남역 11·12번 출구 도보 1분 · 1994년 개원 33년 전통 · 3인 원장단 책임 협진
        </span>
        <h1 className="wb-ka wbka" style={{ fontSize: 'clamp(2rem, 5.5vw, 3.75rem)', fontWeight: 900, lineHeight: 1.2, marginBottom: '20px', color: '#fff' }}>
          1:1 맞춤 치과 상담 · 빠른 예약 안내<br />
          <span style={{ color: '#93c5fd' }}>
            강남역 화이트스타일치과의원
          </span>
        </h1>
        <p className="wb-ka wbka" style={{ fontSize: '18px', color: '#cbd5e1', maxWidth: '640px', margin: '0 auto', lineHeight: 1.8 }}>
          김준헌 병원장 · 이봉진 대표원장 · 박선혜 원장(치주과 전문의) 3인 원장단 협진과<br />
          3단계 통증 완화 시스템, 일본어 전담 통역 스태프 3명 상주 체계를 안내합니다.
        </p>
      </section>

      {/* CONTACT BUTTONS */}
      <section style={{ padding: '60px 16px', background: '#f8fafc' }}>
        <div style={{ maxWidth: '920px', margin: '0 auto' }}>
          <h2 className="wb-ka wbka" style={{ fontSize: '2rem', fontWeight: 800, textAlign: 'center', marginBottom: '8px', color: '#0f172a' }}>
            지금 바로 상담 및 진료 예약하기
          </h2>
          <p className="wb-ka wbka" style={{ textAlign: 'center', color: '#64748b', marginBottom: '36px', fontSize: '17px' }}>
            원하시는 채널로 1:1 비용·기간 상담과 예약을 진행하실 수 있습니다
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px', marginBottom: '40px' }}>
            <a href="https://booking.naver.com/booking/13/bizes/265482" target="_blank" rel="noopener noreferrer"
              className="wb-ka wbka"
              style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '20px 22px', borderRadius: '16px', background: '#03C75A', color: '#fff', fontWeight: 800, fontSize: '15px', textDecoration: 'none', boxShadow: '0 8px 24px rgba(3,199,90,0.28)' }}>
              <span style={{ fontSize: '24px' }}>📅</span>
              <div>
                <div style={{ fontSize: '12px', opacity: 0.9 }}>네이버 빠른 예약 (1분 완료)</div>
                <div>온라인 즉시 예약하기</div>
              </div>
            </a>

            <a href="https://pf.kakao.com/_Vtxdwl" target="_blank" rel="noopener noreferrer"
              className="wb-ka wbka"
              style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '20px 22px', borderRadius: '16px', background: '#FEE500', color: '#3c1e1e', fontWeight: 800, fontSize: '15px', textDecoration: 'none', boxShadow: '0 8px 24px rgba(254,229,0,0.35)' }}>
              <span style={{ fontSize: '24px' }}>💬</span>
              <div>
                <div style={{ fontSize: '12px', opacity: 0.78 }}>카카오톡 1:1 비용·기간 상담</div>
                <div>ID: whitestyle2</div>
              </div>
            </a>

            <a href="tel:1577-7287"
              className="wb-ka wbka"
              style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '20px 22px', borderRadius: '16px', background: '#1e3a8a', color: '#fff', fontWeight: 800, fontSize: '15px', textDecoration: 'none', boxShadow: '0 8px 24px rgba(30,58,138,0.28)' }}>
              <span style={{ fontSize: '24px' }}>📞</span>
              <div>
                <div style={{ fontSize: '12px', opacity: 0.85 }}>대표전화 연결</div>
                <div>1577-7287 / 02-569-7528</div>
              </div>
            </a>

            <a href="https://line.me/ti/p/~whitestyle1" target="_blank" rel="noopener noreferrer"
              className="wb-ka wbka"
              style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '20px 22px', borderRadius: '16px', background: '#06C755', color: '#fff', fontWeight: 800, fontSize: '15px', textDecoration: 'none', boxShadow: '0 8px 24px rgba(6,199,85,0.28)' }}>
              <span style={{ fontSize: '24px' }}>🟢</span>
              <div>
                <div style={{ fontSize: '12px', opacity: 0.9 }}>LINE 日本語直通相談</div>
                <div>ID: whitestyle1</div>
              </div>
            </a>

            <a href="tel:+82-10-3046-5010"
              className="wb-ka wbka"
              style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '20px 22px', borderRadius: '16px', background: '#0f172a', color: '#fde68a', fontWeight: 800, fontSize: '15px', textDecoration: 'none', boxShadow: '0 8px 24px rgba(15,23,42,0.25)' }}>
              <span style={{ fontSize: '24px' }}>🇯🇵</span>
              <div>
                <div style={{ fontSize: '12px', color: '#e2e8f0' }}>日本語通訳スタッフ直通電話</div>
                <div>+82-10-3046-5010</div>
              </div>
            </a>
          </div>

          {/* Online Pre-Intake & AI Referral Check Form */}
          <QuickIntakeConsultForm />

          {/* Hours */}
          <div className="wb-ka wbka" style={{ background: '#fff', borderRadius: '20px', padding: '28px', boxShadow: '0 2px 16px rgba(0,0,0,0.06)', border: '1px solid #e2e8f0' }}>
            <h3 style={{ fontWeight: 800, fontSize: '18px', marginBottom: '20px', color: '#0f172a' }}>🕐 진료 시간 및 오시는 길</h3>
            {[
              { day: '월 · 화 · 수 · 금', time: '10:00 – 19:00', note: '(점심시간 13:00–14:00)', bg: '#eff6ff' },
              { day: '토요일', time: '10:00 – 14:00', note: '(점심시간 없음 / 초진 접수 13:30까지)', bg: '#eff6ff' },
              { day: '목 / 일 / 공휴일', time: '휴진', note: '', bg: '#f8fafc' },
            ].map(h => (
              <div key={h.day} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 18px', borderRadius: '12px', background: h.bg, marginBottom: '8px' }}>
                <span style={{ fontWeight: 700, color: '#1e293b' }}>{h.day}</span>
                <span style={{ fontWeight: 800, color: h.time === '휴진' ? '#94a3b8' : '#1d4ed8' }}>
                  {h.time} <span style={{ fontWeight: 400, fontSize: '13px', color: '#64748b' }}>{h.note}</span>
                </span>
              </div>
            ))}
            <div className="wb-ka wbka" style={{ marginTop: '16px', padding: '14px 18px', borderRadius: '12px', background: '#f8fafc', color: '#334155', fontSize: '14px', lineHeight: 1.7 }}>
              📍 (06134) 서울특별시 강남구 강남대로92길 17 (역삼동 819-10) 대승빌딩 B1·1·2층 · 강남역 11·12번 출구 도보 1분
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ padding: '80px 16px', background: '#ffffff' }}>
        <div style={{ maxWidth: '760px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '52px' }}>
            <span style={{
              display: 'inline-block', padding: '6px 20px', borderRadius: '999px',
              background: '#eff6ff', color: '#1d4ed8', fontSize: '12px', fontWeight: 800,
              letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '20px',
              border: '1px solid #dbeafe',
            }}>
              FAQ
            </span>
            <h2 className="wb-ka wbka" style={{ fontSize: 'clamp(1.8rem, 4vw, 2.6rem)', fontWeight: 900, color: '#0f172a', marginBottom: '12px' }}>
              자주 묻는 질문 (FAQ)
            </h2>
            <p className="wb-ka wbka" style={{ color: '#64748b', fontSize: '17px', lineHeight: 1.7 }}>
              강남역 화이트스타일치과의원의 진료 시스템, 일본어 통역 지원, 예약 및 사후관리 안내를 확인하세요.
            </p>
          </div>

          {faqs.map((item, i) => (
            <FAQItem key={i} q={item.q} a={item.a} />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '60px 16px', background: '#f8fafc', textAlign: 'center' }}>
        <p className="wb-ka wbka" style={{ color: '#64748b', marginBottom: '20px', fontSize: '17px' }}>오시는 길과 주차 안내를 미리 확인하세요</p>
        <a href="/about/location"
          className="wb-ka wbka"
          style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '16px 32px', borderRadius: '14px', background: '#0f172a', color: '#fff', fontWeight: 800, fontSize: '17px', textDecoration: 'none' }}>
          📍 강남역 도보 1분 오시는 길 보기
        </a>
      </section>
    </div>
  );
}
