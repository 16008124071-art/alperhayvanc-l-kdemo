document.addEventListener('DOMContentLoaded', () => {
    
    // === YENİ: AÇILIR/KAPANIR (TOGGLE) KUTUCUK İŞLEVİ ===
    const toggleButtons = document.querySelectorAll('.toggle-btn');
    const contentBoxes = document.querySelectorAll('.toggle-content-box');
    let activeBoxId = null; 
    
    toggleButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetId = button.dataset.target;
            const targetBox = document.getElementById(targetId);
            
            // Eğer aynı butona tekrar basılırsa (kapatma)
            if (activeBoxId === targetId) {
                targetBox.style.display = 'none'; 
                button.classList.remove('active'); 
                activeBoxId = null;
                return;
            }

            // Önceki tüm kutuları ve butonları kapat/sıfırla
            contentBoxes.forEach(box => {
                box.style.display = 'none';
            });
            toggleButtons.forEach(btn => {
                btn.classList.remove('active');
            });
            
            // Yeni kutuyu aç
            if (targetBox) {
                targetBox.style.display = 'block';
                button.classList.add('active');
                activeBoxId = targetId;

                // Kullanıcının açılan içeriğe odaklanması için scroll et
                setTimeout(() => {
                     targetBox.scrollIntoView({ behavior: 'smooth', block: 'start', offset: -100 });
                }, 100);
            }
        });
    });


    // === GÖRSEL SLIDER İŞLEVİ ===
    const sliderWrapper = document.querySelector('.slider-wrapper');
    const images = document.querySelectorAll('.slider-image');
    const prevButton = document.querySelector('.slider-button.prev');
    const nextButton = document.querySelector('.slider-button.next');
    
    if (sliderWrapper && images.length > 0) {
        let currentIndex = 0;
        const totalImages = images.length;
        
        const updateSlider = () => {
            const offset = -currentIndex * 100;
            sliderWrapper.style.transform = `translateX(${offset}%)`;
        };

        prevButton.addEventListener('click', () => {
            currentIndex = (currentIndex - 1 + totalImages) % totalImages;
            updateSlider();
        });

        nextButton.addEventListener('click', () => {
            currentIndex = (currentIndex + 1) % totalImages;
            updateSlider();
        });
        
        // Otomatik kaydırma
        setInterval(() => {
            currentIndex = (currentIndex + 1) % totalImages;
            updateSlider();
        }, 5000); 
    }
});