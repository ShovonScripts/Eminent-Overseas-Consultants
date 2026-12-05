(function() {
  var canvas = document.createElement('canvas');
  canvas.id = 'jpParticles';
  canvas.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9999;';
  document.body.insertBefore(canvas, document.body.firstChild);

  var ctx = canvas.getContext('2d');
  var chars = '夢未来学日本留学成功支援教育受験言葉文化友情挑戦可能性知識経験目標希望感謝一生懸命輝自分道新世界出会努力笑顔頑張絆興味集中'.split('');
  var particles = [];
  var count = 65;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  for (var i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      char: chars[Math.floor(Math.random() * chars.length)],
      size: 14 + Math.random() * 26,
      speed: 0.1 + Math.random() * 0.3,
      drift: (Math.random() - 0.5) * 0.3,
      opacity: 0.12 + Math.random() * 0.14,
      phase: Math.random() * Math.PI * 2,
    });
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    var isDark = document.documentElement.getAttribute('data-theme') !== 'light';

    for (var i = 0; i < count; i++) {
      var p = particles[i];
      p.y -= p.speed;
      p.x += Math.sin(p.phase) * p.drift;
      p.phase += 0.008;

      if (p.y < -40) {
        p.y = canvas.height + 20;
        p.x = Math.random() * canvas.width;
      }
      if (p.x < -30) p.x = canvas.width + 30;
      if (p.x > canvas.width + 30) p.x = -30;

      ctx.globalAlpha = p.opacity;
      ctx.fillStyle = isDark ? 'rgba(255,255,255,0.5)' : 'rgba(0,0,0,0.35)';
      ctx.font = p.size + 'px "Noto Sans JP", "Hiragino Sans", "Yu Gothic", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(p.char, p.x, p.y);
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(draw);
  }

  setTimeout(draw, 100);
})();
