document.addEventListener('DOMContentLoaded', () => {

    // 0. Header: scroll shadow + burger menu
    const siteHeader = document.getElementById('site-header');
    const burger = document.getElementById('burger');
    const navLinks = document.getElementById('nav-links');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
            siteHeader.classList.add('scrolled');
        } else {
            siteHeader.classList.remove('scrolled');
        }
    });

    burger.addEventListener('click', () => {
        burger.classList.toggle('open');
        navLinks.classList.toggle('open');
    });

    // Close mobile menu on nav link click
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            burger.classList.remove('open');
            navLinks.classList.remove('open');
        });
    });

    // 1. Hero Widget Interactive (Glitch Widget)
    const vpnToggle = document.getElementById('vpn-toggle');
    const glitchWidget = document.querySelector('.glitch-widget');
    const signalIndicator = document.getElementById('signal-indicator');
    const networkType = document.getElementById('network-type');
    const statusIcon = document.getElementById('status-icon');
    const terminalLogs = document.getElementById('terminal-logs');
    const bars = document.querySelectorAll('.signal-indicator .bar');

    vpnToggle.addEventListener('change', (e) => {
        if (e.target.checked) {
            // VPN Enabled State
            glitchWidget.classList.add('active');
            signalIndicator.classList.remove('error');
            signalIndicator.classList.add('success');
            networkType.textContent = 'LTE / 5G';
            statusIcon.textContent = '✅';
            
            bars.forEach(bar => bar.classList.remove('inactive'));

            terminalLogs.innerHTML = '';
            
            const logs = [
                { text: 'Инициализация протокола обфускации...', type: 'success', delay: 100 },
                { text: 'Маскировка трафика XTLS/VLESS...', type: 'success', delay: 600 },
                { text: 'Обход глушилки провайдера: УСПЕШНО', type: 'success', delay: 1200 },
                { text: 'Трафик замаскирован. Связь стабильна.', type: 'success', delay: 1800 }
            ];

            let timeoutLogs = [];

            logs.forEach((log) => {
                timeoutLogs.push(setTimeout(() => {
                    const logLine = document.createElement('div');
                    logLine.className = `log-line ${log.type} typewriter`;
                    logLine.textContent = log.text;
                    terminalLogs.appendChild(logLine);
                    terminalLogs.scrollTop = terminalLogs.scrollHeight;
                }, log.delay));
            });

            // Store timeouts on element to clear if toggled back quickly
            vpnToggle.timeouts = timeoutLogs;

        } else {
            // VPN Disabled State
            if (vpnToggle.timeouts) {
                vpnToggle.timeouts.forEach(t => clearTimeout(t));
            }
            glitchWidget.classList.remove('active');
            signalIndicator.classList.remove('success');
            signalIndicator.classList.add('error');
            networkType.textContent = 'EDGE';
            statusIcon.textContent = '❌';

            bars.forEach((bar, index) => {
                if(index > 0) bar.classList.add('inactive');
            });

            terminalLogs.innerHTML = '';
            
            const logLine1 = document.createElement('div');
            logLine1.className = 'log-line error typewriter';
            logLine1.textContent = 'Ошибка: Соединение сброшено...';
            
            const logLine2 = document.createElement('div');
            logLine2.className = 'log-line error typewriter';
            logLine2.textContent = 'Попытка переподключения [1/5]...';
            logLine2.style.animationDelay = '0.5s';

            terminalLogs.appendChild(logLine1);
            setTimeout(() => terminalLogs.appendChild(logLine2), 500);
        }
    });

    // 2. Stepper Interactive
    const steps = document.querySelectorAll('.step');
    const visualBox = document.getElementById('visual-box');
    const visualIcon = document.getElementById('visual-icon');
    const visualDesc = document.getElementById('visual-desc');

    const stepData = {
        '1': { icon: '📥', desc: 'Установка клиента' },
        '2': { icon: '🔑', desc: 'Получение конфига' },
        '3': { icon: '🚀', desc: 'Связь восстановлена' }
    };

    steps.forEach(step => {
        step.addEventListener('click', () => {
            // Remove active class from all
            steps.forEach(s => s.classList.remove('active'));
            // Add active class to clicked
            step.classList.add('active');

            const stepNum = step.getAttribute('data-step');
            const data = stepData[stepNum];

            // Animate transition
            visualBox.classList.remove('active-anim');
            visualBox.style.opacity = 0;
            
            setTimeout(() => {
                visualIcon.textContent = data.icon;
                visualDesc.textContent = data.desc;
                visualBox.style.opacity = 1;
                visualBox.classList.add('active-anim');
            }, 300);
        });
    });

    // Initialize first step animation
    visualBox.classList.add('active-anim');

    // 3. FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-q');
        question.addEventListener('click', () => {
            // Toggle current
            const isActive = item.classList.contains('active');
            
            // Close all
            faqItems.forEach(i => i.classList.remove('active'));
            
            // If wasn't active, open it
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    // 4. SEO Spoiler Toggle
    const toggleHeader = document.getElementById('seo-toggle');
    const spoilerContainer = document.getElementById('seo-spoiler');
    
    if (toggleHeader && spoilerContainer) {
        toggleHeader.addEventListener('click', () => {
            spoilerContainer.classList.toggle('active');
        });
    }

});
