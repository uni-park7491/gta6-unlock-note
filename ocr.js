// 로컬 스크린샷 OCR. <script src="./ocr.js"></script> 뒤에 readShot(file, onProgress)를 호출한다.
(() => {
  'use strict';
  const assets = new URL('./ocr/', document.currentScript?.src || document.baseURI);
  const langs = 'kor+eng';
  const MAX_BYTES = 30 * 1024 * 1024;
  const STOP_AFTER_MS = 90000;
  let busy = false;

  // 화면 캡처는 긴 변 1600px, 최대 230만 화소로 제한해 휴대폰의 캔버스 메모리를 아낀다.
  async function prepare(file, run) {
    const image = new Image();
    const url = URL.createObjectURL(file);
    const canvas = document.createElement('canvas');
    run.release = () => {
      image.onload = image.onerror = null;
      image.removeAttribute('src');
      URL.revokeObjectURL(url);
      canvas.width = canvas.height = 0;
    };
    await new Promise((resolve, reject) => {
      image.onload = resolve;
      image.onerror = () => reject(new Error('사진을 열 수 없습니다. PNG 또는 JPG 화면 캡처를 선택해 주세요.'));
      image.src = url;
    });
    const w = image.naturalWidth, h = image.naturalHeight;
    if (!w || !h || w * h > 52000000) {
      throw new Error('사진 해상도가 너무 높거나 잘못되었습니다. 목록만 잘라 다시 시도해 주세요.');
    }
    const longest = Math.max(w, h);
    const scale = Math.min(2, longest < 1500 ? 1500 / longest : 1, 1600 / longest, Math.sqrt(2304000 / (w * h)));
    canvas.width = Math.max(1, Math.round(w * scale));
    canvas.height = Math.max(1, Math.round(h * scale));
    const ctx = canvas.getContext('2d', { alpha: false, willReadFrequently: true });
    if (!ctx) throw new Error('이미지 처리 공간이 부족합니다. 목록 부분만 잘라 다시 시도해 주세요.');
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(image, 0, 0, canvas.width, canvas.height);

    // 밝은 글자를 어두운 글자로 바꾸고 작은 회색 글자의 대비를 높인다.
    const frame = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const pixels = frame.data;
    let light = 0, sampled = 0;
    for (let i = 0; i < pixels.length; i += 64) {
      light += pixels[i] * .299 + pixels[i + 1] * .587 + pixels[i + 2] * .114;
      sampled++;
    }
    const dark = light / sampled < 128;
    for (let i = 0; i < pixels.length; i += 4) {
      const y = (77 * pixels[i] + 150 * pixels[i + 1] + 29 * pixels[i + 2]) >> 8;
      pixels[i] = pixels[i + 1] = pixels[i + 2] = 128 + 1.34 * ((dark ? 255 - y : y) - 128);
    }
    ctx.putImageData(frame, 0, 0);
    const png = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
    if (!png) throw new Error('이미지를 변환하지 못했습니다. 더 작은 화면 캡처를 선택해 주세요.');
    run.release();
    run.release = null;
    return new Uint8Array(await png.arrayBuffer());
  }

  // Tesseract.js 7.0.0의 브라우저 워커를 직접 구동한다. 초기화 도중에도 곧바로 종료할 수 있다.
  // worker와 core를 교체할 때에는 같은 버전의 작업 형식과 qa/ocr 테스트를 함께 확인한다.
  async function recognize(file, run, status) {
    status('사진의 글자를 선명하게 만드는 중');
    const image = await prepare(file, run);
    if (run.stopped) return '';
    let worker;
    try {
      worker = new Worker(new URL('worker.min.js', assets).href);
    } catch (_) {
      throw new Error('글자 인식 기능을 시작할 수 없습니다. 브라우저에서 페이지를 다시 열어 주세요.');
    }
    run.worker = worker;
    let job = 0;
    function send(action, payload, transfer = []) {
      if (run.stopped) return Promise.reject(new Error('인식이 중단되었습니다.'));
      const jobId = String(++job);
      const problem = action === 'recognize'
        ? '글자를 읽지 못했습니다. 글씨가 있는 부분만 잘라 다시 시도해 주세요.'
        : '글자 인식 파일을 불러오지 못했습니다. 앱이 열린 주소에 다시 연결해 주세요.';
      return new Promise((resolve, reject) => {
        worker.onerror = e => { e.preventDefault(); reject(new Error(problem)); };
        worker.onmessageerror = () => reject(new Error(problem));
        worker.onmessage = e => {
          const packet = e.data;
          if (!packet || packet.jobId !== jobId || run.stopped) return;
          if (packet.status === 'resolve') resolve(packet.data);
          if (packet.status === 'reject') reject(new Error(problem));
          if (packet.status === 'progress' && packet.data?.status === 'recognizing text') {
            status('이 기기에서 글자를 읽는 중 · ' + Math.min(99, Math.round(packet.data.progress * 100)) + '%');
          }
        };
        worker.postMessage({ workerId: 'shot', jobId, action, payload }, transfer);
      });
    }
    const dir = assets.href.slice(0, -1);
    status('글자 인식 기능을 준비하는 중');
    await send('load', { options: { lstmOnly: true, corePath: dir, logging: false } });
    status('한국어와 영어 자료를 불러오는 중');
    await send('loadLanguage', { langs, options: { langPath: dir, gzip: false, cacheMethod: 'none', lstmOnly: true } });
    await send('initialize', { langs, oem: 1, config: {} });
    status('이 기기에서 글자를 읽는 중');
    const result = await send('recognize', {
      image, options: { tessedit_pageseg_mode: '11', user_defined_dpi: '180' }, output: { text: true }
    });
    let text = (result?.text || '').normalize('NFC').replace(/\s*\n\s*/g, '\n').trim();
    // 한글 받침이 여러 줄로 나뉜 경우 한 블록으로 다시 읽고, 미션명 대조가 된 결과만 우선한다.
    if (/[가-힣]/.test(text) && typeof matchProgress === 'function' && typeof D !== 'undefined'
        && D.story && !matchProgress(text,D.story).list.length && !run.stopped) {
      status('한글 미션명을 다시 확인하는 중');
      const again = await send('recognize', {
        image, options: { tessedit_pageseg_mode:'6', user_defined_dpi:'180' }, output: { text:true }
      },[image.buffer]);
      const alt = (again?.text||'').normalize('NFC').trim();
      if (matchProgress(alt,D.story).list.length) text=alt;
    }
    if (!text || !/[가-힣a-zA-Z0-9]/.test(text)) {
      throw new Error('읽을 수 있는 글자가 없습니다. 글자 부분을 크게 잘라 다시 시도해 주세요.');
    }
    status('글자 인식 완료');
    return text;
  }

  // 한 번에 한 장씩만 처리하고, 성공·실패·시간 초과 모두 워커와 원본 사진을 즉시 해제한다.
  window.readShot = async function readShot(file, onProgress) {
    if (busy) throw new Error('먼저 선택한 사진을 읽는 중입니다. 완료 후 다음 사진을 선택해 주세요.');
    if (!(file instanceof Blob) || !file.size || (file.type && !/^image\/(png|jpeg|jpg|webp|heic|heif|avif|bmp|gif|x-png)$/i.test(file.type))) {
      throw new Error('화면을 캡처한 이미지 파일을 선택해 주세요.');
    }
    if (file.size > MAX_BYTES) throw new Error('사진은 30MB까지 읽을 수 있습니다. 목록 부분만 잘라 주세요.');
    if (!/^https?:$/.test(assets.protocol) || assets.origin !== location.origin) {
      throw new Error('글자 인식은 앱의 웹 주소에서 열어야 사용할 수 있습니다.');
    }
    if (!window.Worker || !window.WebAssembly) throw new Error('이 브라우저는 기기 내 글자 인식을 지원하지 않습니다.');
    busy = true;
    const run = { stopped: false };
    let timer, stop, previous;
    const status = message => {
      if (run.stopped || message === previous) return;
      previous = message;
      if (typeof onProgress === 'function') {
        try { onProgress(message); } catch (_) { /* 진행 메시지 오류가 인식을 막지 않도록 한다. */ }
      }
    };
    const deadline = new Promise((_, reject) => {
      stop = () => reject(new Error('글자 인식을 중단했습니다. 화면을 다시 열고 시도해 주세요.'));
      window.addEventListener('pagehide', stop, { once: true });
      timer = window.setTimeout(() => reject(new Error('인식 시간이 길어져 중단했습니다. 글자 부분만 잘라 다시 시도해 주세요.')), STOP_AFTER_MS);
    });
    try {
      return await Promise.race([recognize(file, run, status), deadline]);
    } finally {
      run.stopped = true;
      window.clearTimeout(timer);
      window.removeEventListener('pagehide', stop);
      if (run.worker) run.worker.terminate();
      if (run.release) run.release();
      busy = false;
    }
  };
})();
