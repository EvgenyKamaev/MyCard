        document.addEventListener('DOMContentLoaded', function() {
            const contactItems = document.querySelectorAll('.contact-item');
            const solutionCards = document.querySelectorAll('.solution-card');
            const techItems = document.querySelectorAll('.tech-item');
            const socialLinks = document.querySelectorAll('.social-link');
            
            contactItems.forEach((item, index) => {
                item.style.opacity = '0';
                item.style.transform = 'translateY(10px)';
                
                setTimeout(() => {
                    item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                    item.style.opacity = '1';
                    item.style.transform = 'translateY(0)';
                }, 100 + index * 150);
            });
            
            solutionCards.forEach((card, index) => {
                card.style.opacity = '0';
                card.style.transform = 'translateY(10px)';
                
                setTimeout(() => {
                    card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, 300 + index * 200);
            });
            
            techItems.forEach((item, index) => {
                item.style.opacity = '0';
                item.style.transform = 'translateY(10px)';
                
                setTimeout(() => {
                    item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                    item.style.opacity = '1';
                    item.style.transform = 'translateY(0)';
                }, 800 + index * 80);
            });
            
            socialLinks.forEach((link, index) => {
                link.style.opacity = '0';
                link.style.transform = 'translateY(10px)';
                
                setTimeout(() => {
                    link.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                    link.style.opacity = '1';
                    link.style.transform = 'translateY(0)';
                }, 1000 + index * 200);
            });
            
            const businessCard = document.querySelector('.business-card');
            
            businessCard.addEventListener('mouseenter', () => {
                const header = document.querySelector('.header');
                header.style.transition = 'background 0.5s ease';
                header.style.background = 'linear-gradient(to right, #1565c0, #4527a0)';
            });
            
            businessCard.addEventListener('mouseleave', () => {
                const header = document.querySelector('.header');
                header.style.background = 'linear-gradient(to right, #0d47a1, #311b92)';
            });
            
            const emailContact = document.querySelector('a[href^="mailto:"]');
            if (emailContact) {
                emailContact.addEventListener('click', function(e) {
                    if (e.ctrlKey || e.metaKey) {
                        e.preventDefault();
                        const email = this.querySelector('p').textContent;
                        copyToClipboard(email);
                        showNotification('Email скопирован в буфер обмена: ' + email);
                    }
                });
            }
            
            function copyToClipboard(text) {
                const textarea = document.createElement('textarea');
                textarea.value = text;
                document.body.appendChild(textarea);
                textarea.select();
                document.execCommand('copy');
                document.body.removeChild(textarea);
            }
            
            function showNotification(message) {
                const oldNotification = document.querySelector('.notification');
                if (oldNotification) {
                    oldNotification.remove();
                }
                
                const notification = document.createElement('div');
                notification.className = 'notification';
                notification.textContent = message;
                notification.style.cssText = `
                    position: fixed;
                    top: 20px;
                    right: 20px;
                    background-color: #4caf50;
                    color: white;
                    padding: 15px 20px;
                    border-radius: 5px;
                    box-shadow: 0 5px 15px rgba(0,0,0,0.2);
                    z-index: 1000;
                    opacity: 0;
                    transform: translateY(-20px);
                    transition: opacity 0.3s ease, transform 0.3s ease;
                `;
                
                document.body.appendChild(notification);
                
                setTimeout(() => {
                    notification.style.opacity = '1';
                    notification.style.transform = 'translateY(0)';
                }, 10);
                
                setTimeout(() => {
                    notification.style.opacity = '0';
                    notification.style.transform = 'translateY(-20px)';
                    setTimeout(() => {
                        notification.remove();
                    }, 300);
                }, 3000);
            }
            
            const currentYear = new Date().getFullYear();
            const footerYear = document.querySelector('.footer p');
            if (footerYear) {
                footerYear.textContent = footerYear.textContent.replace('2026', currentYear);
            }
        });