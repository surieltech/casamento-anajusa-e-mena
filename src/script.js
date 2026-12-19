/* =========================================================
   CONTAGEM REGRESSIVA
   ========================================================= */
(function initCountdown() {
    const targetDate = new Date('2027-01-23T20:00:00');

    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');

    if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;

    function pad(n) {
        return String(n).padStart(2, '0');
    }

    function updateCountdown() {
        const now = new Date();
        const diff = targetDate - now;

        if (diff <= 0) {
            daysEl.textContent = '00';
            hoursEl.textContent = '00';
            minutesEl.textContent = '00';
            secondsEl.textContent = '00';
            clearInterval(intervalId);
            return;
        }

        const totalSeconds = Math.floor(diff / 1000);
        const days = Math.floor(totalSeconds / 86400);
        const hours = Math.floor((totalSeconds % 86400) / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        const seconds = totalSeconds % 60;

        daysEl.textContent = pad(days);
        hoursEl.textContent = pad(hours);
        minutesEl.textContent = pad(minutes);
        secondsEl.textContent = pad(seconds);
    }

    updateCountdown();
    const intervalId = setInterval(updateCountdown, 1000);
})();

/* =========================================================
   COPIAR CHAVE PIX
   ========================================================= */
(function initCopyPix() {
    const copyBtn = document.getElementById('copyPixBtn');
    const pixKeyEl = document.getElementById('pixKey');
    const feedbackEl = document.getElementById('pixFeedback');

    if (!copyBtn || !pixKeyEl || !feedbackEl) return;

    let feedbackTimeout;

    function showFeedback(message, isError = false) {
        feedbackEl.textContent = message;
        feedbackEl.style.color = isError ? '#b04a4a' : '';
        feedbackEl.classList.add('is-visible');

        clearTimeout(feedbackTimeout);
        feedbackTimeout = setTimeout(() => {
            feedbackEl.classList.remove('is-visible');
        }, 2500);
    }

    async function copyPixKey() {
        const pixKey = pixKeyEl.textContent.trim();

        try {
            if (navigator.clipboard && window.isSecureContext) {
                await navigator.clipboard.writeText(pixKey);
            } else {
                // Fallback para navegadores antigos ou contextos não seguros
                const textarea = document.createElement('textarea');
                textarea.value = pixKey;
                textarea.style.position = 'fixed';
                textarea.style.opacity = '0';
                document.body.appendChild(textarea);
                textarea.select();
                document.execCommand('copy');
                document.body.removeChild(textarea);
            }

            showFeedback('Chave Pix copiada! ✓');
            copyBtn.innerHTML = '<i class="fa-solid fa-check"></i> Copiado!';

            setTimeout(() => {
                copyBtn.innerHTML = '<i class="fa-regular fa-copy"></i> Copiar chave Pix';
            }, 2500);
        } catch (err) {
            showFeedback('Não foi possível copiar. Copie manualmente.', true);
            console.error('Erro ao copiar Pix:', err);
        }
    }

    copyBtn.addEventListener('click', copyPixKey);
})();