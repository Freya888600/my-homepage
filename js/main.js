/* =========================================================
 * FZY 个人主页交互脚本
 * 功能：深色模式切换、打字机效果、猜数字小游戏、滚动显现
 * 全部使用原生 JavaScript，不依赖任何外部库
 * ========================================================= */

/* ---------- 1. 深色 / 浅色模式切换 ---------- */
(function initTheme() {
  var toggleBtn = document.getElementById('themeToggle');
  if (!toggleBtn) return;

  // 读取本地保存的主题；没有保存过则跟随系统偏好
  var saved = localStorage.getItem('theme');
  var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  var theme = saved || (prefersDark ? 'dark' : 'light');

  applyTheme(theme);

  toggleBtn.addEventListener('click', function () {
    var current = document.documentElement.getAttribute('data-theme');
    var next = current === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    localStorage.setItem('theme', next);
  });

  function applyTheme(mode) {
    document.documentElement.setAttribute('data-theme', mode);
    toggleBtn.textContent = mode === 'dark' ? '☀️' : '🌙';
  }
})();

/* ---------- 2. 首屏打字机效果 ---------- */
(function initTyping() {
  var el = document.getElementById('typed');
  if (!el) return;

  var phrases = [
    '一名正在学习编程的计算机专业学生',
    '喜欢用代码把想法变成现实',
    'C 语言 / 数据结构 / Web 前端',
    '保持热爱，持续输出'
  ];

  var phraseIndex = 0;   // 当前播放到第几句
  var charIndex = 0;      // 当前句打到第几个字
  var deleting = false;   // 是否正在删除

  function tick() {
    var current = phrases[phraseIndex];

    if (!deleting) {
      // 打字阶段
      charIndex++;
      el.textContent = current.slice(0, charIndex);
      if (charIndex === current.length) {
        deleting = true;
        setTimeout(tick, 1600); // 打完停留 1.6 秒
        return;
      }
      setTimeout(tick, 90);
    } else {
      // 删除阶段
      charIndex--;
      el.textContent = current.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
      }
      setTimeout(tick, 45);
    }
  }

  tick();
})();

/* ---------- 3. 猜数字小游戏 ---------- */
(function initGuessGame() {
  var input = document.getElementById('guessInput');
  var guessBtn = document.getElementById('guessBtn');
  var restartBtn = document.getElementById('restartBtn');
  var msg = document.getElementById('guessMsg');
  var countEl = document.getElementById('guessCount');

  if (!input || !guessBtn || !restartBtn || !msg || !countEl) return;

  var answer = 0;
  var attempts = 0;
  var finished = false;

  function newGame() {
    answer = Math.floor(Math.random() * 100) + 1; // 1~100
    attempts = 0;
    finished = false;
    countEl.textContent = '0';
    msg.textContent = '我已经想好了一个 1~100 的整数，来猜猜看吧！';
    msg.className = 'game-msg';
    input.value = '';
    input.disabled = false;
    guessBtn.disabled = false;
    input.focus();
  }

  function handleGuess() {
    if (finished) return;

    var value = Number(input.value);

    // 输入合法性校验
    if (input.value === '' || !Number.isInteger(value) || value < 1 || value > 100) {
      msg.textContent = '请输入 1~100 之间的整数哦～';
      msg.className = 'game-msg high';
      return;
    }

    attempts++;
    countEl.textContent = String(attempts);

    if (value > answer) {
      msg.textContent = '太大了，再小一点！';
      msg.className = 'game-msg high';
    } else if (value < answer) {
      msg.textContent = '太小了，再大一点！';
      msg.className = 'game-msg low';
    } else {
      msg.textContent = '🎉 恭喜猜对了！答案就是 ' + answer + '，你一共猜了 ' + attempts + ' 次。';
      msg.className = 'game-msg win';
      finished = true;
      input.disabled = true;
      guessBtn.disabled = true;
    }

    input.select();
  }

  guessBtn.addEventListener('click', handleGuess);
  restartBtn.addEventListener('click', newGame);

  // 在输入框按回车也可以提交
  input.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') handleGuess();
  });

  newGame();
})();

/* ---------- 4. 滚动进入视口时的淡入动画 ---------- */
(function initReveal() {
  var items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    items.forEach(function (node) { node.classList.add('visible'); });
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // 只播放一次
      }
    });
  }, { threshold: 0.15 });

  items.forEach(function (node) { observer.observe(node); });
})();
