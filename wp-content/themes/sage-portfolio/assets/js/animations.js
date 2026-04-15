(function() {
  // COUNTER ANIMATIONS
  function animateCounter(el, target, duration) {
    duration = duration || 2000;
    var start = performance.now();
    var update = function(now) {
      var progress = Math.min((now - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(target * eased);
      if (progress < 1) requestAnimationFrame(update);
    };
    requestAnimationFrame(update);
  }

  var metricYears = document.getElementById('metricYears');
  var metricProjects = document.getElementById('metricProjects');
  if (metricYears && metricProjects) {
    setTimeout(function() {
      animateCounter(metricYears, 10, 2500);
      animateCounter(metricProjects, 6, 2000);
    }, 1500);
  }

  // SCROLL REVEAL
  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        entry.target.querySelectorAll('.arsenal-bar-fill').forEach(function(bar, i) {
          setTimeout(function() { bar.classList.add('animated'); }, i * 100);
        });
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.reveal').forEach(function(el) { observer.observe(el); });

  // EXPERIMENT NUMBER SCRAMBLE
  var expEl = document.getElementById('expNum');
  if (expEl) {
    var glitchChars = '0123456789ABCDEF';
    var expInterval;

    function scrambleExp() {
      var count = 0;
      clearInterval(expInterval);
      expInterval = setInterval(function() {
        expEl.textContent = Array.from({ length: 4 }, function() {
          return glitchChars[Math.floor(Math.random() * glitchChars.length)];
        }).join('');
        count++;
        if (count > 15) {
          clearInterval(expInterval);
          expEl.textContent = '0247';
        }
      }, 60);
    }

    scrambleExp();
    setInterval(scrambleExp, 8000);
  }

  // MICRO-GLITCHES ON HERO NAME
  var heroName = document.querySelector('.hero-name');
  if (heroName) {
    setInterval(function() {
      if (Math.random() > 0.85) {
        heroName.style.textShadow =
          (Math.random() * 4 - 2) + 'px 0 rgba(255,0,0,0.4), ' +
          (Math.random() * 4 - 2) + 'px 0 rgba(0,255,65,0.4), ' +
          '0 0 60px rgba(0,255,65,0.1)';
        setTimeout(function() {
          heroName.style.textShadow = '0 0 60px rgba(0,255,65,0.1), 0 0 120px rgba(0,255,65,0.05)';
        }, 80);
      }
    }, 300);
  }

  // SMOOTH SCROLL FOR NAV
  document.querySelectorAll('.site-nav a[href^="#"]').forEach(function(link) {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      var target = document.querySelector(link.getAttribute('href'));
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // FOOTER TIME PULSE
  var coordsEl = document.getElementById('footerCoords');
  if (coordsEl) {
    setInterval(function() {
      var now = new Date();
      var timeStr = now.toLocaleTimeString('en-US', { hour12: false });
      coordsEl.textContent = 'LAT 38.8339 / LNG -104.8214 / ' + timeStr;
    }, 1000);
  }
})();
