/**
 * LinktoQR - Fast & friendly QR code generator
 * Runs entirely in the browser. No data is sent anywhere.
 */
(function () {
  'use strict';

  // --------------------------------------------------
  // Translations
  // --------------------------------------------------
  const I18N = {
    en: {
      pageTitle: 'LinktoQR - Fast & Friendly QR Code Generator',
      metaDescription: 'LinktoQR - Turn any link into a beautiful QR code in seconds. Free, open source, and privacy-friendly.',
      eyebrow: 'Free \u2022 Open Source \u2022 No sign-up',
      heroTitle1: 'Turn any link into a',
      heroTitle2: 'beautiful QR code',
      heroSub: 'Fast, friendly, and private. Your link stays in your browser \u2014 we never store it.',
      step1Title: 'Your link',
      step1Desc: 'Paste any URL. The QR code updates instantly.',
      urlLabel: 'Website URL',
      urlHint: 'Tip: include https:// for the most reliable scans.',
      urlHintEmpty: 'Type or paste a link to generate your QR code.',
      urlHintInvalid: 'This doesn\u2019t look like a full URL. The QR will still encode it exactly as typed.',
      step2Title: 'Customize',
      step2Desc: 'Make it yours with colors, shapes, and a logo.',
      tabStyle: 'Style',
      tabColor: 'Color',
      tabLogo: 'Logo',
      dotStyleLabel: 'Dot style',
      dotRounded: 'Rounded',
      dotDots: 'Dots',
      dotClassy: 'Classy',
      dotClassyRounded: 'Classy rounded',
      dotSquare: 'Square',
      dotExtraRounded: 'Extra rounded',
      cornerSquareLabel: 'Corner frame',
      cornerExtraRounded: 'Extra rounded',
      cornerDot: 'Dot',
      cornerSquare: 'Square',
      cornerDotLabel: 'Corner dot',
      cornerDotDot: 'Dot',
      cornerDotSquare: 'Square',
      fgColorLabel: 'QR color',
      bgColorLabel: 'Background',
      gradientLabel: 'Use gradient color',
      gradientColorLabel: 'Gradient end color',
      logoLabel: 'Center logo (optional)',
      logoPlaceholder: 'No logo',
      uploadLogo: 'Upload logo',
      removeLogo: 'Remove',
      logoHint: 'PNG, JPG, SVG or WebP. Your image stays on your device.',
      logoSizeLabel: 'Logo size',
      logoMarginLabel: 'Add space around logo',
      previewLabel: 'Live preview',
      statusReady: 'Ready',
      statusWaiting: 'Waiting for a link',
      scanNote: 'Scans to the exact link you entered.',
      downloadPng: 'Download PNG',
      downloadSvg: 'Download SVG',
      downloadHint: 'PNG is great for sharing. SVG is perfect for print.',
      featFastTitle: 'Instant',
      featFastDesc: 'Your QR code updates as you type. No waiting, no clicks.',
      featPrivateTitle: 'Private',
      featPrivateDesc: 'Everything runs in your browser. Your links never leave your device.',
      featOpenTitle: 'Open source',
      featOpenDesc: 'Free forever. Inspect the code, fork it, and make it your own.',
      footerNote: 'Made with care. No tracking.',
      footerSource: 'Source on GitHub',
      clearUrl: 'Clear URL',
      githubLabel: 'View source on GitHub',
      logoPreviewAlt: 'Logo preview',
      qrAria: 'QR code preview',
      urlPlaceholder: 'https://example.com',
      defaultUrl: 'https://example.com'
    },
    vi: {
      pageTitle: 'LinktoQR - Tạo mã QR nhanh chóng & thân thiện',
      metaDescription: 'LinktoQR - Biến mọi liên kết thành mã QR đẹp mắt trong vài giây. Miễn phí, mã nguồn mở và tôn trọng riêng tư.',
      eyebrow: 'Miễn phí \u2022 Mã nguồn mở \u2022 Không cần đăng ký',
      heroTitle1: 'Biến mọi liên kết thành',
      heroTitle2: 'mã QR đẹp mắt',
      heroSub: 'Nhanh, thân thiện và riêng tư. Liên kết của bạn luôn nằm trong trình duyệt \u2014 chúng tôi không lưu trữ.',
      step1Title: 'Liên kết của bạn',
      step1Desc: 'Dán bất kỳ URL nào. Mã QR sẽ cập nhật ngay lập tức.',
      urlLabel: 'Địa chỉ website (URL)',
      urlHint: 'Mẹo: thêm https:// để quét ổn định nhất.',
      urlHintEmpty: 'Nhập hoặc dán liên kết để tạo mã QR.',
      urlHintInvalid: 'Đây chưa giống một URL đầy đủ. Mã QR vẫn sẽ mã hoá đúng như bạn nhập.',
      step2Title: 'Tùy chỉnh',
      step2Desc: 'Tạo dấu ấn riêng với màu sắc, kiểu dáng và logo.',
      tabStyle: 'Kiểu dáng',
      tabColor: 'Màu sắc',
      tabLogo: 'Logo',
      dotStyleLabel: 'Kiểu chấm',
      dotRounded: 'Bo tròn',
      dotDots: 'Chấm tròn',
      dotClassy: 'Thanh lịch',
      dotClassyRounded: 'Thanh lịch bo tròn',
      dotSquare: 'Vuông',
      dotExtraRounded: 'Bo tròn nhiều',
      cornerSquareLabel: 'Khung góc',
      cornerExtraRounded: 'Bo tròn nhiều',
      cornerDot: 'Chấm',
      cornerSquare: 'Vuông',
      cornerDotLabel: 'Chấm góc',
      cornerDotDot: 'Chấm',
      cornerDotSquare: 'Vuông',
      fgColorLabel: 'Màu mã QR',
      bgColorLabel: 'Màu nền',
      gradientLabel: 'Dùng màu chuyển sắc',
      gradientColorLabel: 'Màu chuyển sắc cuối',
      logoLabel: 'Logo ở giữa (tùy chọn)',
      logoPlaceholder: 'Chưa có logo',
      uploadLogo: 'Tải logo lên',
      removeLogo: 'Gỡ bỏ',
      logoHint: 'PNG, JPG, SVG hoặc WebP. Ảnh của bạn luôn ở trên thiết bị.',
      logoSizeLabel: 'Kích thước logo',
      logoMarginLabel: 'Thêm khoảng cách quanh logo',
      previewLabel: 'Xem trước trực tiếp',
      statusReady: 'Sẵn sàng',
      statusWaiting: 'Đang chờ liên kết',
      scanNote: 'Khi quét sẽ mở đúng liên kết bạn đã nhập.',
      downloadPng: 'Tải PNG',
      downloadSvg: 'Tải SVG',
      downloadHint: 'PNG phù hợp để chia sẻ. SVG lý tưởng để in ấn.',
      featFastTitle: 'Tức thì',
      featFastDesc: 'Mã QR cập nhật ngay khi bạn nhập. Không chờ đợi, không cần nhấp thêm.',
      featPrivateTitle: 'Riêng tư',
      featPrivateDesc: 'Mọi thứ chạy trong trình duyệt. Liên kết của bạn không rời khỏi thiết bị.',
      featOpenTitle: 'Mã nguồn mở',
      featOpenDesc: 'Miễn phí mãi mãi. Bạn có thể xem mã, fork và tùy biến theo ý muốn.',
      footerNote: 'Làm bằng sự tận tâm. Không theo dõi.',
      footerSource: 'Mã nguồn trên GitHub',
      clearUrl: 'Xóa URL',
      githubLabel: 'Xem mã nguồn trên GitHub',
      logoPreviewAlt: 'Xem trước logo',
      qrAria: 'Xem trước mã QR',
      urlPlaceholder: 'https://example.com',
      defaultUrl: 'https://example.com'
    }
  };

  // --------------------------------------------------
  // State
  // --------------------------------------------------
  const state = {
    lang: detectInitialLang(),
    url: 'https://example.com',
    dotStyle: 'rounded',
    cornerSquareStyle: 'extra-rounded',
    cornerDotStyle: 'dot',
    fgColor: '#4f46e5',
    bgColor: '#ffffff',
    useGradient: false,
    gradientColor: '#06b6d4',
    logoDataUrl: null,
    logoSize: 0.35,
    logoMargin: true
  };

  let qr = null;
  let updateTimer = null;

  // --------------------------------------------------
  // Elements
  // --------------------------------------------------
  const els = {};

  function cacheEls() {
    els.urlInput = document.getElementById('urlInput');
    els.clearUrlBtn = document.getElementById('clearUrlBtn');
    els.urlHint = document.getElementById('urlHint');
    els.dotStyle = document.getElementById('dotStyle');
    els.cornerSquareStyle = document.getElementById('cornerSquareStyle');
    els.cornerDotStyle = document.getElementById('cornerDotStyle');
    els.fgColor = document.getElementById('fgColor');
    els.fgColorText = document.getElementById('fgColorText');
    els.bgColor = document.getElementById('bgColor');
    els.bgColorText = document.getElementById('bgColorText');
    els.useGradient = document.getElementById('useGradient');
    els.gradientOptions = document.getElementById('gradientOptions');
    els.gradientColor = document.getElementById('gradientColor');
    els.gradientColorText = document.getElementById('gradientColorText');
    els.logoInput = document.getElementById('logoInput');
    els.logoPreview = document.getElementById('logoPreview');
    els.logoPreviewImg = document.getElementById('logoPreviewImg');
    els.removeLogoBtn = document.getElementById('removeLogoBtn');
    els.logoSize = document.getElementById('logoSize');
    els.logoSizeValue = document.getElementById('logoSizeValue');
    els.logoMargin = document.getElementById('logoMargin');
    els.qrCanvas = document.getElementById('qrCanvas');
    els.previewUrlText = document.getElementById('previewUrlText');
    els.statusPill = document.getElementById('statusPill');
    els.statusText = document.getElementById('statusText');
    els.downloadPngBtn = document.getElementById('downloadPngBtn');
    els.downloadSvgBtn = document.getElementById('downloadSvgBtn');
    els.githubLink = document.getElementById('githubLink');
    els.githubLinkFooter = document.getElementById('githubLinkFooter');
    els.langBtns = Array.from(document.querySelectorAll('.lang-btn[data-lang]'));
    els.tabs = Array.from(document.querySelectorAll('.tab[data-tab]'));
    els.tabPanels = Array.from(document.querySelectorAll('.tab-panel'));
  }

  // --------------------------------------------------
  // Helpers
  // --------------------------------------------------
  function t(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key;
  }

  function detectInitialLang() {
    try {
      const saved = localStorage.getItem('linktoqr-lang');
      if (saved === 'vi' || saved === 'en') return saved;
    } catch (e) { /* ignore */ }
    const nav = (navigator.language || '').toLowerCase();
    return nav.startsWith('vi') ? 'vi' : 'en';
  }

  function persistLang(lang) {
    try { localStorage.setItem('linktoqr-lang', lang); } catch (e) { /* ignore */ }
  }

  function normalizeHex(value) {
    if (typeof value !== 'string') return null;
    let v = value.trim();
    if (!v) return null;
    if (v[0] !== '#') v = '#' + v;
    if (/^#[0-9a-fA-F]{3}$/.test(v)) {
      v = '#' + v[1] + v[1] + v[2] + v[2] + v[3] + v[3];
    }
    if (/^#[0-9a-fA-F]{6}$/.test(v)) return v.toLowerCase();
    return null;
  }

  function isLikelyUrl(value) {
    if (!value) return false;
    try {
      const u = new URL(value);
      return u.protocol === 'http:' || u.protocol === 'https:' || u.protocol === 'mailto:' || u.protocol === 'tel:';
    } catch (e) {
      // Also accept bare domains like example.com
      return /^[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)+([\/:?#].*)?$/i.test(value);
    }
  }

  function getEffectiveUrl() {
    const raw = els.urlInput.value;
    const trimmed = raw.trim();
    return trimmed;
  }

  function getQrData() {
    // Encode exactly what the user entered (trimmed). If empty, use a friendly placeholder.
    const value = getEffectiveUrl();
    return value || 'https://example.com';
  }

  function debounce(fn, delay) {
    let timer = null;
    return function () {
      const args = arguments;
      clearTimeout(timer);
      timer = setTimeout(function () { fn.apply(null, args); }, delay);
    };
  }

  function getDotsOptions() {
    const base = {
      type: state.dotStyle
    };
    if (state.useGradient) {
      base.gradient = {
        type: 'linear',
        rotation: Math.PI / 4,
        colorStops: [
          { offset: 0, color: state.fgColor },
          { offset: 1, color: state.gradientColor }
        ]
      };
    } else {
      base.color = state.fgColor;
    }
    return base;
  }

  function getCornerSquareOptions() {
    const opt = { type: state.cornerSquareStyle };
    if (state.useGradient) {
      opt.gradient = {
        type: 'linear',
        rotation: Math.PI / 4,
        colorStops: [
          { offset: 0, color: state.fgColor },
          { offset: 1, color: state.gradientColor }
        ]
      };
    } else {
      opt.color = state.fgColor;
    }
    return opt;
  }

  function getCornerDotOptions() {
    const opt = { type: state.cornerDotStyle };
    // Keep corner dots solid for better scan reliability
    opt.color = state.fgColor;
    return opt;
  }

  function buildQrOptions() {
    const data = getQrData();
    const hasLogo = !!state.logoDataUrl;
    return {
      width: 1024,
      height: 1024,
      type: 'svg',
      data: data,
      margin: 16,
      qrOptions: {
        typeNumber: 0,
        mode: 'Byte',
        errorCorrectionLevel: hasLogo ? 'H' : 'M'
      },
      image: state.logoDataUrl || undefined,
      imageOptions: {
        crossOrigin: 'anonymous',
        margin: state.logoMargin ? 8 : 0,
        imageSize: state.logoSize,
        hideBackgroundDots: true
      },
      dotsOptions: getDotsOptions(),
      backgroundOptions: {
        color: state.bgColor
      },
      cornersSquareOptions: getCornerSquareOptions(),
      cornersDotOptions: getCornerDotOptions()
    };
  }

  // --------------------------------------------------
  // Rendering
  // --------------------------------------------------
  function ensureQr() {
    if (qr) return qr;
    if (typeof QRCodeStyling === 'undefined') {
      console.error('QRCodeStyling library not loaded.');
      return null;
    }
    qr = new QRCodeStyling(buildQrOptions());
    els.qrCanvas.innerHTML = '';
    qr.append(els.qrCanvas);
    return qr;
  }

  function renderQr() {
    const instance = ensureQr();
    if (!instance) return;
    instance.update(buildQrOptions());
    syncPreviewMeta();
  }

  const renderQrDebounced = debounce(renderQr, 120);

  function syncPreviewMeta() {
    const value = getEffectiveUrl();
    const display = value || t('urlPlaceholder');
    els.previewUrlText.textContent = display;
    els.previewUrlText.title = display;

    if (!value) {
      setStatus('waiting');
      els.urlHint.textContent = t('urlHintEmpty');
      els.urlHint.style.color = '';
      els.urlInput.classList.remove('has-error');
      return;
    }

    if (isLikelyUrl(value)) {
      setStatus('ready');
      els.urlHint.textContent = t('urlHint');
      els.urlHint.style.color = '';
      els.urlInput.classList.remove('has-error');
    } else {
      setStatus('ready');
      els.urlHint.textContent = t('urlHintInvalid');
      els.urlHint.style.color = '#9a5b2f';
      els.urlInput.classList.remove('has-error');
    }
  }

  function setStatus(kind) {
    if (kind === 'waiting') {
      els.statusPill.classList.remove('error');
      els.statusText.textContent = t('statusWaiting');
    } else if (kind === 'error') {
      els.statusPill.classList.add('error');
      els.statusText.textContent = t('statusReady');
    } else {
      els.statusPill.classList.remove('error');
      els.statusText.textContent = t('statusReady');
    }
  }

  // --------------------------------------------------
  // Language
  // --------------------------------------------------
  function applyTranslations() {
    document.documentElement.lang = state.lang;
    document.title = t('pageTitle');

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', t('metaDescription'));

    document.querySelectorAll('[data-i18n]').forEach(function (node) {
      const key = node.getAttribute('data-i18n');
      const value = t(key);
      if (value) node.textContent = value;
    });

    // Attributes / special cases
    els.urlInput.placeholder = t('urlPlaceholder');
    els.clearUrlBtn.setAttribute('aria-label', t('clearUrl'));
    els.clearUrlBtn.setAttribute('title', t('clearUrl').replace(' URL', ''));
    els.githubLink.setAttribute('aria-label', t('githubLabel'));
    els.githubLink.setAttribute('title', 'GitHub');
    els.githubLinkFooter.setAttribute('aria-label', t('githubLabel'));
    els.logoPreviewImg.alt = t('logoPreviewAlt');
    els.qrCanvas.setAttribute('aria-label', t('qrAria'));

    // Update lang buttons
    els.langBtns.forEach(function (btn) {
      const isActive = btn.getAttribute('data-lang') === state.lang;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });

    // Re-sync dynamic text
    syncPreviewMeta();
  }

  function setLang(lang) {
    state.lang = lang === 'vi' ? 'vi' : 'en';
    persistLang(state.lang);
    applyTranslations();
  }

  // --------------------------------------------------
  // Tabs
  // --------------------------------------------------
  function setActiveTab(tabName) {
    els.tabs.forEach(function (tab) {
      const isActive = tab.getAttribute('data-tab') === tabName;
      tab.classList.toggle('active', isActive);
      tab.setAttribute('aria-selected', isActive ? 'true' : 'false');
      tab.setAttribute('tabindex', isActive ? '0' : '-1');
    });
    els.tabPanels.forEach(function (panel) {
      const isActive = panel.id === 'tab-' + tabName;
      panel.toggleAttribute('hidden', !isActive);
      panel.classList.toggle('active', isActive);
    });
  }

  // --------------------------------------------------
  // Color syncing
  // --------------------------------------------------
  function bindColorPair(colorInput, textInput, onChange) {
    colorInput.addEventListener('input', function () {
      textInput.value = colorInput.value;
      onChange(colorInput.value);
    });
    textInput.addEventListener('input', function () {
      const normalized = normalizeHex(textInput.value);
      if (normalized) {
        colorInput.value = normalized;
        textInput.value = normalized;
        onChange(normalized);
      }
    });
    textInput.addEventListener('blur', function () {
      const normalized = normalizeHex(textInput.value);
      if (normalized) {
        textInput.value = normalized;
        colorInput.value = normalized;
      } else {
        // revert to current color input value
        textInput.value = colorInput.value;
      }
    });
  }

  // --------------------------------------------------
  // Logo handling
  // --------------------------------------------------
  function handleLogoFile(file) {
    if (!file) return;
    if (!file.type || !/^image\/(png|jpeg|jpg|svg\+xml|webp)$/.test(file.type)) {
      // Try to allow by extension as a fallback
      const name = (file.name || '').toLowerCase();
      if (!/\.(png|jpe?g|svg|webp)$/.test(name)) {
        return;
      }
    }
    const reader = new FileReader();
    reader.onload = function (e) {
      const result = e && e.target ? e.target.result : null;
      if (typeof result !== 'string') return;
      state.logoDataUrl = result;
      els.logoPreviewImg.src = result;
      els.logoPreview.classList.add('has-image');
      els.removeLogoBtn.disabled = false;
      renderQr();
    };
    reader.readAsDataURL(file);
  }

  function clearLogo() {
    state.logoDataUrl = null;
    els.logoPreviewImg.removeAttribute('src');
    els.logoPreview.classList.remove('has-image');
    els.logoInput.value = '';
    els.removeLogoBtn.disabled = true;
    renderQr();
  }

  // --------------------------------------------------
  // Download
  // --------------------------------------------------
  function download(format) {
    const instance = ensureQr();
    if (!instance) return;
    // Ensure latest state is applied before download
    instance.update(buildQrOptions());
    const ext = format === 'svg' ? 'svg' : 'png';
    try {
      instance.download({ name: 'linktoqr', extension: ext });
    } catch (err) {
      console.error('Download failed:', err);
    }
  }

  // --------------------------------------------------
  // GitHub link resolution
  // --------------------------------------------------
  function resolveGithubLink() {
    // 1) Meta tag override: <meta name="github-repo" content="https://github.com/user/repo">
    const meta = document.querySelector('meta[name="github-repo"]');
    if (meta) {
      const content = (meta.getAttribute('content') || '').trim();
      if (content) return content;
    }
    // 2) If hosted on GitHub Pages, derive repo URL
    const host = window.location.hostname || '';
    const path = window.location.pathname || '';
    if (host.endsWith('.github.io')) {
      const owner = host.replace('.github.io', '');
      const parts = path.split('/').filter(Boolean);
      if (parts.length > 0) {
        // Project page: https://owner.github.io/repo/...
        return 'https://github.com/' + owner + '/' + parts[0];
      }
      // User/org page
      return 'https://github.com/' + owner + '/' + owner + '.github.io';
    }
    // 3) Fallback: placeholder that is easy to update
    return 'https://github.com/your-username/linktoqr';
  }

  function applyGithubLink() {
    const url = resolveGithubLink();
    if (els.githubLink) els.githubLink.href = url;
    if (els.githubLinkFooter) els.githubLinkFooter.href = url;
  }

  // --------------------------------------------------
  // Event wiring
  // --------------------------------------------------
  function bindEvents() {
    // Language
    els.langBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        setLang(btn.getAttribute('data-lang'));
      });
    });

    // Tabs
    els.tabs.forEach(function (tab, index) {
      tab.addEventListener('click', function () {
        setActiveTab(tab.getAttribute('data-tab'));
      });
      tab.addEventListener('keydown', function (e) {
        let nextIndex = -1;
        if (e.key === 'ArrowRight') nextIndex = (index + 1) % els.tabs.length;
        else if (e.key === 'ArrowLeft') nextIndex = (index - 1 + els.tabs.length) % els.tabs.length;
        else if (e.key === 'Home') nextIndex = 0;
        else if (e.key === 'End') nextIndex = els.tabs.length - 1;
        if (nextIndex >= 0) {
          e.preventDefault();
          els.tabs[nextIndex].focus();
          setActiveTab(els.tabs[nextIndex].getAttribute('data-tab'));
        }
      });
    });

    // URL input
    els.urlInput.addEventListener('input', function () {
      renderQrDebounced();
      syncPreviewMeta();
    });
    els.urlInput.addEventListener('blur', function () {
      // Gentle normalization: if user typed a bare domain, prepend https:// on blur? 
      // No - keep the user's exact input to honor "result scans to that link".
      // Just sync.
      syncPreviewMeta();
    });

    els.clearUrlBtn.addEventListener('click', function () {
      els.urlInput.value = '';
      els.urlInput.focus();
      renderQr();
      syncPreviewMeta();
    });

    // Style selects
    els.dotStyle.addEventListener('change', function () {
      state.dotStyle = els.dotStyle.value;
      renderQr();
    });
    els.cornerSquareStyle.addEventListener('change', function () {
      state.cornerSquareStyle = els.cornerSquareStyle.value;
      renderQr();
    });
    els.cornerDotStyle.addEventListener('change', function () {
      state.cornerDotStyle = els.cornerDotStyle.value;
      renderQr();
    });

    // Colors
    bindColorPair(els.fgColor, els.fgColorText, function (val) {
      state.fgColor = val;
      renderQr();
    });
    bindColorPair(els.bgColor, els.bgColorText, function (val) {
      state.bgColor = val;
      renderQr();
    });
    bindColorPair(els.gradientColor, els.gradientColorText, function (val) {
      state.gradientColor = val;
      renderQr();
    });

    els.useGradient.addEventListener('change', function () {
      state.useGradient = els.useGradient.checked;
      els.gradientOptions.classList.toggle('show', state.useGradient);
      renderQr();
    });

    // Logo
    els.logoInput.addEventListener('change', function (e) {
      const file = e.target.files && e.target.files[0];
      handleLogoFile(file);
    });
    els.removeLogoBtn.addEventListener('click', clearLogo);

    els.logoSize.addEventListener('input', function () {
      state.logoSize = parseInt(els.logoSize.value, 10) / 100;
      els.logoSizeValue.textContent = els.logoSize.value + '%';
      renderQrDebounced();
    });

    els.logoMargin.addEventListener('change', function () {
      state.logoMargin = els.logoMargin.checked;
      renderQr();
    });

    // Download
    els.downloadPngBtn.addEventListener('click', function () { download('png'); });
    els.downloadSvgBtn.addEventListener('click', function () { download('svg'); });
  }

  // --------------------------------------------------
  // Init
  // --------------------------------------------------
  function init() {
    cacheEls();
    applyGithubLink();
    applyTranslations();
    setActiveTab('style');

    // Sync initial control values to state
    state.url = els.urlInput.value.trim();
    state.dotStyle = els.dotStyle.value;
    state.cornerSquareStyle = els.cornerSquareStyle.value;
    state.cornerDotStyle = els.cornerDotStyle.value;
    state.fgColor = normalizeHex(els.fgColor.value) || state.fgColor;
    state.bgColor = normalizeHex(els.bgColor.value) || state.bgColor;
    state.gradientColor = normalizeHex(els.gradientColor.value) || state.gradientColor;
    state.useGradient = els.useGradient.checked;
    state.logoSize = parseInt(els.logoSize.value, 10) / 100;
    state.logoMargin = els.logoMargin.checked;

    els.gradientOptions.classList.toggle('show', state.useGradient);
    els.logoSizeValue.textContent = els.logoSize.value + '%';

    bindEvents();
    renderQr();
    syncPreviewMeta();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
