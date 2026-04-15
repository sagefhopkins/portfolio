(function initHologram() {
  var container = document.getElementById('hologramContainer');
  var canvas = document.getElementById('hologramCanvas');
  if (!container || !canvas) return;

  var scene = new THREE.Scene();
  var camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 1000);
  camera.position.z = 4;

  var renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    alpha: true,
    antialias: true
  });
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0);

  var hologramGroup = new THREE.Group();
  scene.add(hologramGroup);

  var imageUrl = 'https://www.noclickautomation.com/wp-content/uploads/2026/02/Untitled-design.png';

  var img = new Image();
  img.crossOrigin = 'anonymous';

  function buildHologram(texture) {
    if (texture) {
      texture.wrapS = THREE.ClampToEdgeWrapping;
      texture.wrapT = THREE.ClampToEdgeWrapping;
    }

    var planeGeometry = new THREE.PlaneGeometry(2, 2.5);
    var planeMaterial;

    if (texture) {
      planeMaterial = new THREE.ShaderMaterial({
        uniforms: {
          uTexture: { value: texture },
          uTime: { value: 0 },
          uGlitchIntensity: { value: 0 }
        },
        vertexShader: [
          'varying vec2 vUv;',
          'varying vec3 vPosition;',
          'void main() {',
          '  vUv = uv;',
          '  vPosition = position;',
          '  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);',
          '}'
        ].join('\n'),
        fragmentShader: [
          'uniform sampler2D uTexture;',
          'uniform float uTime;',
          'uniform float uGlitchIntensity;',
          'varying vec2 vUv;',
          'varying vec3 vPosition;',
          'void main() {',
          '  vec2 uv = vUv;',
          '  float glitch = uGlitchIntensity * sin(uTime * 50.0 + vPosition.y * 20.0) * 0.008;',
          '  uv.x += glitch;',
          '  vec4 texColor = texture2D(uTexture, uv);',
          '  vec3 holoTint = texColor.rgb * 0.85 + vec3(0.0, 0.15, 0.05);',
          '  float scanline = sin(vUv.y * 200.0) * 0.015 + 0.985;',
          '  holoTint *= scanline;',
          '  float edgeFade = smoothstep(0.0, 0.08, vUv.y) * smoothstep(1.0, 0.92, vUv.y);',
          '  float flicker = 0.98 + sin(uTime * 10.0) * 0.02;',
          '  float alpha = texColor.a * 0.95 * edgeFade * flicker;',
          '  alpha = clamp(alpha, 0.0, 0.95);',
          '  vec3 finalColor = holoTint * flicker + vec3(0.0, 0.03, 0.01);',
          '  gl_FragColor = vec4(finalColor, alpha);',
          '}'
        ].join('\n'),
        transparent: true,
        side: THREE.DoubleSide,
        depthWrite: false
      });
    } else {
      planeMaterial = new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uGlitchIntensity: { value: 0 }
        },
        vertexShader: [
          'varying vec2 vUv;',
          'varying vec3 vPosition;',
          'void main() {',
          '  vUv = uv;',
          '  vPosition = position;',
          '  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);',
          '}'
        ].join('\n'),
        fragmentShader: [
          'uniform float uTime;',
          'uniform float uGlitchIntensity;',
          'varying vec2 vUv;',
          'varying vec3 vPosition;',
          'void main() {',
          '  vec2 uv = vUv;',
          '  float gradient = smoothstep(0.3, 0.7, 1.0 - abs(uv.x - 0.5) * 2.0);',
          '  gradient *= smoothstep(0.0, 0.3, uv.y) * smoothstep(1.0, 0.7, uv.y);',
          '  vec3 phosphor = vec3(0.0, gradient * 0.8, gradient * 0.2);',
          '  float scanline = sin(vUv.y * 400.0) * 0.04 + 0.96;',
          '  phosphor *= scanline;',
          '  float gridX = step(0.98, fract(uv.x * 20.0));',
          '  float gridY = step(0.98, fract(uv.y * 30.0));',
          '  phosphor += vec3(0.0, (gridX + gridY) * 0.1, 0.0);',
          '  float flicker = 0.95 + sin(uTime * 15.0) * 0.05;',
          '  float edgeFade = smoothstep(0.0, 0.15, vUv.y) * smoothstep(1.0, 0.85, vUv.y);',
          '  float alpha = gradient * 0.6 * edgeFade * flicker;',
          '  gl_FragColor = vec4(phosphor * flicker, alpha);',
          '}'
        ].join('\n'),
        transparent: true,
        side: THREE.DoubleSide,
        depthWrite: false
      });
    }

    var plane = new THREE.Mesh(planeGeometry, planeMaterial);
    hologramGroup.add(plane);

    var wireGeometry = new THREE.PlaneGeometry(2.08, 2.58);
    var wireMaterial = new THREE.MeshBasicMaterial({
      color: 0x00ff41,
      wireframe: true,
      transparent: true,
      opacity: 0.15
    });
    var wireframe = new THREE.Mesh(wireGeometry, wireMaterial);
    wireframe.position.z = 0.01;
    hologramGroup.add(wireframe);

    for (var i = 0; i < 3; i++) {
      var ringGeometry = new THREE.RingGeometry(0.8 + i * 0.05, 0.82 + i * 0.05, 64);
      var ringMaterial = new THREE.MeshBasicMaterial({
        color: 0x00ff41,
        transparent: true,
        opacity: 0.15 - i * 0.04,
        side: THREE.DoubleSide
      });
      var ring = new THREE.Mesh(ringGeometry, ringMaterial);
      ring.position.y = -1.35;
      ring.rotation.x = Math.PI / 2;
      hologramGroup.add(ring);
    }

    var particleCount = 50;
    var particleGeometry = new THREE.BufferGeometry();
    var positions = new Float32Array(particleCount * 3);

    for (var j = 0; j < particleCount; j++) {
      var angle = Math.random() * Math.PI * 2;
      var radius = 0.8 + Math.random() * 0.6;
      positions[j * 3] = Math.cos(angle) * radius;
      positions[j * 3 + 1] = (Math.random() - 0.5) * 3;
      positions[j * 3 + 2] = Math.sin(angle) * radius;
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    var particleMaterial = new THREE.PointsMaterial({
      color: 0x00ff41,
      size: 0.03,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending
    });

    var particles = new THREE.Points(particleGeometry, particleMaterial);
    hologramGroup.add(particles);

    var time = 0;
    var targetRotation = 0;
    var currentRotation = 0;
    var isDragging = false;
    var previousMouseX = 0;
    var autoRotate = true;
    var glitchTimer = 0;

    var onPointerDown = function(e) {
      isDragging = true;
      autoRotate = false;
      previousMouseX = e.clientX || (e.touches && e.touches[0].clientX);
      container.style.cursor = 'grabbing';
    };

    var onPointerMove = function(e) {
      if (!isDragging) return;
      var clientX = e.clientX || (e.touches && e.touches[0].clientX);
      var delta = clientX - previousMouseX;
      targetRotation += delta * 0.01;
      previousMouseX = clientX;
    };

    var onPointerUp = function() {
      isDragging = false;
      container.style.cursor = 'grab';
      setTimeout(function() { autoRotate = true; }, 2000);
    };

    container.addEventListener('mousedown', onPointerDown);
    container.addEventListener('touchstart', onPointerDown);
    window.addEventListener('mousemove', onPointerMove);
    window.addEventListener('touchmove', onPointerMove);
    window.addEventListener('mouseup', onPointerUp);
    window.addEventListener('touchend', onPointerUp);

    function animate() {
      requestAnimationFrame(animate);
      time += 0.016;

      if (autoRotate) {
        targetRotation += 0.003;
      }

      currentRotation += (targetRotation - currentRotation) * 0.08;
      hologramGroup.rotation.y = currentRotation;
      hologramGroup.position.y = Math.sin(time * 0.8) * 0.05;

      planeMaterial.uniforms.uTime.value = time;

      glitchTimer -= 0.016;
      if (glitchTimer <= 0 && Math.random() > 0.998) {
        planeMaterial.uniforms.uGlitchIntensity.value = 0.5;
        glitchTimer = 0.05;
      } else if (glitchTimer <= 0) {
        planeMaterial.uniforms.uGlitchIntensity.value *= 0.85;
      }

      var pos = particles.geometry.attributes.position.array;
      for (var k = 0; k < particleCount; k++) {
        pos[k * 3 + 1] += 0.01;
        if (pos[k * 3 + 1] > 1.5) {
          pos[k * 3 + 1] = -1.5;
        }
      }
      particles.geometry.attributes.position.needsUpdate = true;
      particles.rotation.y += 0.002;

      renderer.render(scene, camera);
    }

    animate();

    window.addEventListener('resize', function() {
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    });
  }

  img.onload = function() {
    var texture = new THREE.Texture(img);
    texture.needsUpdate = true;
    buildHologram(texture);
  };

  img.onerror = function() {
    console.log('Image CORS blocked, using fallback hologram');
    buildHologram(null);
  };

  img.src = imageUrl;
})();
