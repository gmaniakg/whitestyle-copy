/**
 * WhiteStyle Dental Clinic — Three.js WebGL Interactive Dot Graph Engine (Hydrogen Build)
 * Renders high-precision 3D particle dot graphs driven by verified clinical cohorts.
 */
(function () {
  function createGlowTexture() {
    var c = document.createElement('canvas');
    c.width = 64;
    c.height = 64;
    var ctx = c.getContext('2d');
    var grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 31);
    grad.addColorStop(0, 'rgba(255,255,255,1)');
    grad.addColorStop(0.38, 'rgba(255,255,255,0.85)');
    grad.addColorStop(0.75, 'rgba(255,255,255,0.22)');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 64);
    var tex = new THREE.CanvasTexture(c);
    return tex;
  }

  function hexToRgbArray(hex) {
    var clean = hex.replace('#', '');
    var n = parseInt(clean, 16);
    return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
  }

  // Deterministic pseudo-random generator for reproducible clinical clusters
  function mulberry32(seed) {
    return function () {
      var t = (seed += 0x6d2b79f5);
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function buildClusterPoints(groups, totalDots, modeLayout, seed) {
    var rand = mulberry32(seed || 33);
    var pos = new Float32Array(totalDots * 3);
    var col = new Float32Array(totalDots * 3);

    var sumWeight = groups.reduce(function (acc, g) { return acc + g.weight; }, 0);
    var cursor = 0;

    groups.forEach(function (g, gIdx) {
      var count = gIdx === groups.length - 1
        ? totalDots - cursor
        : Math.max(1, Math.round((g.weight / sumWeight) * totalDots));
      var rgb = hexToRgbArray(g.color);

      for (var i = 0; i < count && cursor < totalDots; i++) {
        var idx3 = cursor * 3;
        var u = rand();
        var v = rand();
        var w = rand();

        var x = 0, y = 0, z = 0;

        if (modeLayout === 'arch') {
          // 3D dental arch dot ribbon
          var angle = (u - 0.5) * Math.PI * 1.15;
          var rad = 2.4 + (v - 0.5) * 0.65 + (gIdx - 1) * 0.25;
          x = Math.sin(angle) * rad * 1.25;
          z = Math.cos(angle) * rad - 1.1;
          y = (gIdx - 1) * 0.95 + (w - 0.5) * 0.55;
        } else if (modeLayout === 'timeline') {
          // Left-to-right longitudinal survival ribbon (years along X, height along Y)
          var tFrac = i / Math.max(1, count);
          x = -3.8 + tFrac * 7.6 + (u - 0.5) * 0.16;
          var drop = g.drop || 0.08;
          var baseH = (g.baseY !== undefined ? g.baseY : (1 - gIdx * 0.45)) - tFrac * drop * 2.4;
          y = baseH + (v - 0.5) * 0.42;
          z = (w - 0.5) * 1.2 + Math.sin(tFrac * Math.PI * 2 + gIdx) * 0.35;
        } else if (modeLayout === 'columns') {
          // Grouped vertical dot-density towers
          var nCols = groups.length;
          var colX = (gIdx - (nCols - 1) / 2) * (6.8 / Math.max(2, nCols));
          var colH = Math.max(0.6, (g.heightScale || g.weight / sumWeight) * 4.8);
          x = colX + (u - 0.5) * 0.95;
          y = -1.9 + v * colH;
          z = (w - 0.5) * 0.95;
        } else if (modeLayout === 'canal') {
          // Vertical endodontic root lumen & preservation halo
          if (gIdx === 0) {
            // Preserved glowing core + crown canopy
            var tC = u;
            var radius = 0.22 + (1 - tC) * 0.95 + (v - 0.5) * 0.18;
            var theta = w * Math.PI * 2;
            x = Math.cos(theta) * radius;
            z = Math.sin(theta) * radius;
            y = -2.2 + tC * 4.4;
          } else {
            // Outer warning satellite ring
            var ang2 = u * Math.PI * 2;
            var rad2 = 2.6 + v * 0.85;
            x = Math.cos(ang2) * rad2;
            z = Math.sin(ang2) * rad2;
            y = (w - 0.5) * 1.5 - 0.6;
          }
        } else {
          // 4-Pillar orbital cluster constellation
          var centerA = (gIdx / Math.max(1, groups.length)) * Math.PI * 2;
          var cx = Math.cos(centerA) * 2.3;
          var cz = Math.sin(centerA) * 1.6;
          var rSphere = 0.4 + Math.pow(u, 0.5) * 1.35;
          var phi = v * Math.PI * 2;
          var costh = 2 * w - 1;
          var sinth = Math.sqrt(Math.max(0, 1 - costh * costh));
          x = cx + rSphere * sinth * Math.cos(phi);
          y = (gIdx % 2 === 0 ? 0.35 : -0.35) + rSphere * costh;
          z = cz + rSphere * sinth * Math.sin(phi);
        }

        pos[idx3] = x;
        pos[idx3 + 1] = y;
        pos[idx3 + 2] = z;

        col[idx3] = rgb[0];
        col[idx3 + 1] = rgb[1];
        col[idx3 + 2] = rgb[2];
        cursor++;
      }
    });

    return { positions: pos, colors: col };
  }

  window.initWhitepaperDotGraph = function (containerId, config) {
    var wrap = document.getElementById(containerId);
    if (!wrap || typeof THREE === 'undefined') return;

    var totalDots = config.totalDots || 2400;
    var modes = config.modes || [];
    if (!modes.length) return;

    var readoutEl = document.getElementById(config.readoutId);
    var toggleBtn = document.getElementById(config.pauseBtnId);

    var width = wrap.clientWidth || 600;
    var height = wrap.clientHeight || 390;

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 100);
    camera.position.set(0, 0.7, 8.6);

    var renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch (e) {
      wrap.innerHTML = '<div style="padding:24px;color:#e5edf8;">이 기기에서 WebGL을 사용할 수 없어 하단 표로 데이터를 제공합니다.</div>';
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    wrap.innerHTML = '';
    wrap.appendChild(renderer.domElement);
    renderer.domElement.setAttribute('aria-label', config.ariaLabel || '3D 임상 데이터 도트 그래프');

    // Subtle spatial reference grid
    var gridHelper = new THREE.GridHelper(11, 22, 0x26486e, 0x162b44);
    gridHelper.position.y = -2.25;
    scene.add(gridHelper);

    var datasets = modes.map(function (m, idx) {
      return buildClusterPoints(m.groups, totalDots, m.layout, 101 + idx * 37);
    });

    var currentPositions = new Float32Array(datasets[0].positions);
    var currentColors = new Float32Array(datasets[0].colors);
    var targetPositions = datasets[0].positions;
    var targetColors = datasets[0].colors;

    var geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(currentPositions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(currentColors, 3));

    var material = new THREE.PointsMaterial({
      size: config.dotSize || 0.16,
      map: createGlowTexture(),
      vertexColors: true,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      opacity: 0.94,
    });

    var points = new THREE.Points(geometry, material);
    scene.add(points);

    // Active 3D orbital motion enabled by default (user can toggle pause via button)
    var isPaused = false;
    var isDragging = false;
    var prevX = 0, prevY = 0;
    var rotY = 0.2, rotX = 0.18;

    renderer.domElement.addEventListener('pointerdown', function (e) {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    });
    window.addEventListener('pointerup', function () { isDragging = false; });
    window.addEventListener('pointermove', function (e) {
      if (!isDragging) return;
      var dx = e.clientX - prevX;
      var dy = e.clientY - prevY;
      prevX = e.clientX;
      prevY = e.clientY;
      rotY += dx * 0.008;
      rotX = Math.max(-0.8, Math.min(0.9, rotX + dy * 0.006));
    });

    function setMode(idx) {
      var m = modes[idx];
      if (!m) return;
      targetPositions = datasets[idx].positions;
      targetColors = datasets[idx].colors;

      var buttons = wrap.parentElement.querySelectorAll('.webgl-tab[data-mode-idx]');
      buttons.forEach(function (b) {
        b.setAttribute('aria-pressed', String(Number(b.getAttribute('data-mode-idx')) === idx));
      });
      if (readoutEl) {
        readoutEl.innerHTML = '<strong>' + m.headline + '</strong> <span>' + m.summary + '</span>';
      }
    }

    if (wrap.parentElement) {
      var tabs = wrap.parentElement.querySelectorAll('.webgl-tab[data-mode-idx]');
      tabs.forEach(function (btn) {
        btn.addEventListener('click', function () {
          setMode(Number(btn.getAttribute('data-mode-idx')));
        });
      });
    }

    if (toggleBtn) {
      toggleBtn.textContent = isPaused ? '모션 재생' : '모션 일시정지';
      toggleBtn.addEventListener('click', function () {
        isPaused = !isPaused;
        toggleBtn.textContent = isPaused ? '모션 재생' : '모션 일시정지';
      });
    }

    setMode(0);

    var clock = new THREE.Clock();
    function animate() {
      requestAnimationFrame(animate);
      var t = clock.getElapsedTime();

      var posAttr = geometry.attributes.position;
      var colAttr = geometry.attributes.color;
      var lerpSpeed = isPaused ? 0.25 : 0.075;

      for (var i = 0; i < currentPositions.length; i++) {
        currentPositions[i] += (targetPositions[i] - currentPositions[i]) * lerpSpeed;
        currentColors[i] += (targetColors[i] - currentColors[i]) * lerpSpeed;
      }
      posAttr.needsUpdate = true;
      colAttr.needsUpdate = true;

      if (!isDragging && !isPaused) {
        rotY += 0.0042;
      }
      points.rotation.y = rotY;
      points.rotation.x = rotX + (isPaused ? 0 : Math.sin(t * 0.5) * 0.04);
      gridHelper.rotation.y = rotY * 0.25;

      renderer.render(scene, camera);
    }
    animate();

    window.addEventListener('resize', function () {
      var w = wrap.clientWidth;
      var h = wrap.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
  };
})();
