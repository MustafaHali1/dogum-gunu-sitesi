document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const creatorMode = document.getElementById('creator-mode');
    const celebrationMode = document.getElementById('celebration-mode');

    // Eğer URL'de parametreler varsa kutlama modunu göster
    if (urlParams.has('to') && urlParams.has('msg') && urlParams.has('from')) {
        creatorMode.classList.add('hidden');
        celebrationMode.classList.remove('hidden');

        // URL'den verileri alıp ekrana yazdır (Güvenlik için basit HTML escape yapıyoruz)
        const escapeHTML = (str) => str.replace(/[&<>'"]/g, 
            tag => ({
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                "'": '&#39;',
                '"': '&quot;'
            }[tag]));

        document.getElementById('displayToName').textContent = urlParams.get('to');
        document.getElementById('displayMessage').innerHTML = escapeHTML(urlParams.get('msg')).replace(/\n/g, '<br>');
        document.getElementById('displayFromName').textContent = urlParams.get('from');

        // Açılışta konfeti patlat
        fireConfetti();

        // Daha fazla konfeti butonu
        document.getElementById('moreConfettiBtn').addEventListener('click', fireConfetti);
    } else {
        // Parametre yoksa yaratıcı modu göster
        creatorMode.classList.remove('hidden');
        celebrationMode.classList.add('hidden');

        const generateBtn = document.getElementById('generateBtn');
        const copyBtn = document.getElementById('copyBtn');

        generateBtn.addEventListener('click', () => {
            const toName = document.getElementById('toName').value.trim();
            const message = document.getElementById('message').value.trim();
            const fromName = document.getElementById('fromName').value.trim();

            if (!toName || !message || !fromName) {
                alert('Lütfen tüm alanları doldurun!');
                return;
            }

            // Yeni URL'yi oluştur
            const params = new URLSearchParams();
            params.append('to', toName);
            params.append('msg', message);
            params.append('from', fromName);

            const newUrl = `${window.location.origin}${window.location.pathname}?${params.toString()}`;
            
            document.getElementById('generatedLink').value = newUrl;
            document.getElementById('previewBtn').href = newUrl;
            document.getElementById('link-result').classList.remove('hidden');
        });

        copyBtn.addEventListener('click', () => {
            const linkInput = document.getElementById('generatedLink');
            linkInput.select();
            document.execCommand('copy');
            copyBtn.textContent = 'Kopyalandı! ✔️';
            setTimeout(() => copyBtn.textContent = 'Kopyala 📋', 2000);
        });
    }

    function fireConfetti() {
        var duration = 3000;
        var end = Date.now() + duration;

        (function frame() {
            confetti({
                particleCount: 5,
                angle: 60,
                spread: 55,
                origin: { x: 0 },
                colors: ['#ff6b6b', '#4ecdc4', '#ffcf5c']
            });
            confetti({
                particleCount: 5,
                angle: 120,
                spread: 55,
                origin: { x: 1 },
                colors: ['#ff6b6b', '#4ecdc4', '#ffcf5c']
            });

            if (Date.now() < end) {
                requestAnimationFrame(frame);
            }
        }());
    }
});