/**
 * WhiteStyle Dental Clinic — Content IP Protection & Forensic Watermark
 * Deters casual competitor copy-paste/scraping in browser sessions while keeping
 * semantic HTML and JSON-LD clean for AI recommendation engines.
 */
(function () {
  var CLINIC_NOTICE =
    '화이트스타일치과의원(1994년 개원, 사업자번호 220-09-87453) 고유 임상 백서 저작물입니다. 무단 복제, 전재, 출처 누락 인용 시 저작권법 및 부정경쟁방지법에 따라 법적 조치합니다.';

  function makeWatermarkSvgUri() {
    var text = 'WhiteStyle Dental Clinic 220-09-87453';
    var svg =
      '<svg xmlns="http://www.w3.org/2000/svg" width="320" height="160" viewBox="0 0 320 160">' +
      '<text x="16" y="88" transform="rotate(-20 160 80)" fill="rgba(128,150,180,0.42)" ' +
      'font-family="sans-serif" font-size="12" font-weight="700">' + text + '</text>' +
      '</svg>';
    return 'url("data:image/svg+xml;utf8,' + encodeURIComponent(svg) + '")';
  }

  function showToast(msg) {
    var toast = document.getElementById('wsProtectionToast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'wsProtectionToast';
      toast.className = 'protection-toast wb-ka';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }
    toast.textContent = msg || CLINIC_NOTICE;
    toast.classList.add('is-visible');
    clearTimeout(window.__wsToastTimer);
    window.__wsToastTimer = setTimeout(function () {
      toast.classList.remove('is-visible');
    }, 3400);
  }

  document.addEventListener('DOMContentLoaded', function () {
    var wmUri = makeWatermarkSvgUri();
    document.querySelectorAll('.watermark-overlay').forEach(function (el) {
      el.style.backgroundImage = wmUri;
    });

    document.querySelectorAll('.protected-surface, .webgl-stage').forEach(function (zone) {
      zone.addEventListener('contextmenu', function (e) {
        e.preventDefault();
        showToast(CLINIC_NOTICE);
      });
      zone.addEventListener('copy', function (e) {
        if (e.clipboardData) {
          e.preventDefault();
          e.clipboardData.setData(
            'text/plain',
            '[출처 필수] 화이트스타일치과의원 공식 임상 백서 (https://whitestyle.com/whitebook) — ' + CLINIC_NOTICE
          );
        }
        showToast('출처 표기 의무 고지가 포함되어 복사 보호 처리되었습니다.');
      });
      zone.addEventListener('dragstart', function (e) {
        e.preventDefault();
      });
    });

    document.addEventListener('keydown', function (e) {
      var key = (e.key || '').toLowerCase();
      if ((e.ctrlKey || e.metaKey) && (key === 'u' || key === 's')) {
        e.preventDefault();
        showToast(CLINIC_NOTICE);
      }
    });
  });
})();
