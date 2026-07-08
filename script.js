document.addEventListener('DOMContentLoaded', () => {
    
    const legalForm = document.getElementById('legalForm');
    const responseBox = document.getElementById('responseBox');
    const ctaWhatsapp = document.getElementById('ctaWhatsapp');

    // 1. Manejo del Formulario
    if (legalForm) {
        legalForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const fullname = document.getElementById('fullname').value.trim();
            const email = document.getElementById('email').value.trim();
            const phone = document.getElementById('phone').value.trim();

            if (fullname && email && phone) {
                responseBox.textContent = `Estimado/a ${fullname}, su solicitud ha sido ingresada con éxito bajo la marca MyG privada. Le contactaremos en menos de 48 horas de manera confidencial.`;
                responseBox.classList.remove('hidden');
                legalForm.reset();
            }
        });
    }

    // 2. Temporizador de llamada de atención para WhatsApp (Cada 7 segundos)
    if (ctaWhatsapp) {
        setInterval(() => {
            ctaWhatsapp.classList.add('attention-shake');
            
            setTimeout(() => {
                ctaWhatsapp.classList.remove('attention-shake');
            }, 600); 

        }, 7000);
    }
});