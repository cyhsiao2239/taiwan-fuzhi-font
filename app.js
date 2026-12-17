/* ==========================================================================
   《臺灣府．字》 Interactive Playground & Scroll Reveal Logic
   ========================================================================== */

(() => {
  const stage = document.getElementById("testerStage");
  const input = document.getElementById("testerInput");
  const splitCompare = document.getElementById("splitCompare");
  const splitPreface = document.getElementById("splitPreface");
  const splitBody = document.getElementById("splitBody");
  const charCount = document.getElementById("charCount");

  const sizeSlider = document.getElementById("sizeSlider");
  const sizeVal = document.getElementById("sizeVal");
  const trackingSlider = document.getElementById("trackingSlider");
  const trackingVal = document.getElementById("trackingVal");
  const leadingSlider = document.getElementById("leadingSlider");
  const leadingVal = document.getElementById("leadingVal");

  const fontButtons = document.querySelectorAll("[data-font]");
  const dirButtons = document.querySelectorAll("[data-dir]");
  const themeButtons = document.querySelectorAll("[data-theme]");
  const presetButtons = document.querySelectorAll(".preset-chip");

  let currentMode = "preface"; // 'preface' | 'body' | 'split'
  let currentDir = "horizontal"; // 'horizontal' | 'vertical'

  function applyTypography() {
    const size = `${sizeSlider.value}px`;
    const tracking = `${(Number(trackingSlider.value) / 100).toFixed(2)}em`;
    const leading = (Number(leadingSlider.value) / 100).toFixed(2);

    sizeVal.textContent = `${sizeSlider.value} px`;
    trackingVal.textContent = `${(Number(trackingSlider.value) / 100).toFixed(2)} em`;
    leadingVal.textContent = leading;

    input.style.fontSize = size;
    input.style.letterSpacing = tracking;
    input.style.lineHeight = leading;

    const splitSize = `${Math.min(Number(sizeSlider.value), 56)}px`;
    [splitPreface, splitBody].forEach((el) => {
      el.style.fontSize = splitSize;
      el.style.letterSpacing = tracking;
      el.style.lineHeight = leading;
    });
  }

  function syncText() {
    const text = input.value;
    const count = [...text.replace(/\s/g, "")].length;
    charCount.textContent = `字數：${count}`;
    splitPreface.textContent = text || "請在上方輸入欲比較之文字…";
    splitBody.textContent = text || "請在上方輸入欲比較之文字…";
  }

  function setFontMode(mode) {
    currentMode = mode;
    fontButtons.forEach((btn) => btn.classList.toggle("active", btn.dataset.font === mode));

    if (mode === "split") {
      splitCompare.hidden = false;
      input.style.minHeight = "96px";
      input.style.fontSize = "26px";
      input.style.fontFamily = "var(--font-ui)";
      input.style.borderBottom = "1px dashed rgba(140, 120, 95, 0.45)";
      input.style.marginBottom = "22px";
      input.style.paddingBottom = "14px";
      stage.classList.remove("vertical-mode");
      if (currentDir === "vertical") {
        splitPreface.style.writingMode = "vertical-rl";
        splitBody.style.writingMode = "vertical-rl";
        splitPreface.style.height = "260px";
        splitBody.style.height = "260px";
      } else {
        splitPreface.style.writingMode = "horizontal-tb";
        splitBody.style.writingMode = "horizontal-tb";
        splitPreface.style.height = "auto";
        splitBody.style.height = "auto";
      }
      syncText();
    } else {
      splitCompare.hidden = true;
      input.style.minHeight = "";
      input.style.borderBottom = "none";
      input.style.marginBottom = "0";
      input.style.paddingBottom = "0";
      input.style.fontFamily = mode === "preface" ? "var(--font-preface)" : "var(--font-body)";
      stage.classList.toggle("vertical-mode", currentDir === "vertical");
      applyTypography();
    }
  }

  function setDirection(dir) {
    currentDir = dir;
    dirButtons.forEach((btn) => btn.classList.toggle("active", btn.dataset.dir === dir));
    setFontMode(currentMode);
  }

  function setTheme(theme) {
    themeButtons.forEach((btn) => btn.classList.toggle("active", btn.dataset.theme === theme));
    stage.classList.remove("theme-ink", "theme-red");
    if (theme === "ink") stage.classList.add("theme-ink");
    if (theme === "red") stage.classList.add("theme-red");
  }

  fontButtons.forEach((btn) => btn.addEventListener("click", () => setFontMode(btn.dataset.font)));
  dirButtons.forEach((btn) => btn.addEventListener("click", () => setDirection(btn.dataset.dir)));
  themeButtons.forEach((btn) => btn.addEventListener("click", () => setTheme(btn.dataset.theme)));

  presetButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      input.value = btn.dataset.text;
      syncText();
      input.focus();
    });
  });

  [sizeSlider, trackingSlider, leadingSlider].forEach((slider) => {
    slider.addEventListener("input", () => {
      if (currentMode === "split") {
        applyTypography();
        input.style.fontSize = "26px";
      } else {
        applyTypography();
      }
    });
  });

  input.addEventListener("input", syncText);

  // Initialize tester
  applyTypography();
  syncText();

  // Gentle scroll reveal for sections
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }
})();
