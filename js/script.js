    import * as THREE from 'three';
    
    // 3D фон
    const canvas = document.getElementById('bg-canvas');
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    
    const starsGeometry = new THREE.BufferGeometry();
    const starsCount = 1500;
    const starsPos = [];
    for (let i = 0; i < starsCount; i++) {
        starsPos.push((Math.random() - 0.5) * 2000);
        starsPos.push((Math.random() - 0.5) * 1000);
        starsPos.push((Math.random() - 0.5) * 500);
    }
    starsGeometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(starsPos), 3));
    const starsMaterial = new THREE.PointsMaterial({ color: 0xffffff, size: 0.4 });
    const stars = new THREE.Points(starsGeometry, starsMaterial);
    scene.add(stars);
    
    camera.position.z = 300;
    function animate() {
        requestAnimationFrame(animate);
        stars.rotation.y += 0.0005;
        stars.rotation.x += 0.0003;
        renderer.render(scene, camera);
    }
    animate();
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
    
    // ========= ДАННЫЕ =========
    const newsData = [
        { title: "Набор в филиал Зуя!", date: "15 марта 2026", desc: "Открыт набор детей от 6 лет. Ждем всех!" },
        { title: "Победа на фестивале «Крымская весна»", date: "5 марта 2026", desc: "Гран-при в номинации народный танец." },
        { title: "Мастер-класс в Симферополе", date: "20 фев 2026", desc: "Занятие по хайтарме для старших групп." }
    ];
    
    const bioData = [
        { name: "Надир Мустафаев", role: "Руководитель", mini: "Стаж 12 лет", full: "Заслуженный деятель искусств Крыма, основатель ансамбля.", img: "https://i.pinimg.com/474x/6c/cc/73/6ccc7364fddee013ccc20f659dc0b7be.jpg?nii=t" },
        { name: "Земфира Мустафаева", role: "Руководитель", mini: "Стаж 10 лет", full: "Балетмейстер, педагог высшей категории.", img: "https://i.pinimg.com/474x/6c/cc/73/6ccc7364fddee013ccc20f659dc0b7be.jpg?nii=t" },
        { name: "Динара Мустафаева", role: "Хореограф", mini: "Стаж 8 лет", full: "Ведущий хореограф, специалист по народным танцам.", img: "https://i.pinimg.com/474x/6c/cc/73/6ccc7364fddee013ccc20f659dc0b7be.jpg?nii=t" },
        { name: "Мунере Ибрагимова", role: "Хореограф", mini: "Стаж 6 лет", full: "Работает с младшими группами.", img: "https://i.pinimg.com/474x/6c/cc/73/6ccc7364fddee013ccc20f659dc0b7be.jpg?nii=t" }
    ];
    
    const scheduleData = {
        "Симферополь": {
            "Понедельник": [{ group: "Средняя группа", time: "15:30-17:00" }, { group: "Старшая группа", time: "17:00-18:30" }],
            "Вторник": [{ group: "Младшая группа", time: "17:00-18:00" }],
            "Среда": [{ group: "Средняя группа", time: "15:30-17:00" }],
            "Четверг": [{ group: "Старшая группа", time: "17:00-18:30" }],
            "Пятница": [{ group: "Смешанная", time: "17:00-18:00" }],
            "Суббота": [], "Воскресенье": []
        },
        "Зуя": {
            "Понедельник": [{ group: "Средняя", time: "15:30-17:00" }, { group: "Старшая", time: "17:00-18:30" }],
            "Вторник": [{ group: "Младшая", time: "17:00-18:00" }],
            "Среда": [{ group: "Средняя", time: "15:30-17:00" }],
            "Четверг": [{ group: "Старшая", time: "17:00-18:30" }],
            "Пятница": [{ group: "Смешанная", time: "17:00-18:00" }],
            "Суббота": [], "Воскресенье": []
        },
        "Скалистое": { "Понедельник": [{ group: "Младшая", time: "16:00-17:30" }], "Среда": [{ group: "Старшая", time: "17:30-19:00" }] },
        "Новожиловка": { "Вторник": [{ group: "Основная", time: "15:30-17:00" }], "Четверг": [{ group: "Основная", time: "15:30-17:00" }] },
        "Солнечногорское": { "Среда": [{ group: "Дети", time: "16:00-17:30" }], "Пятница": [{ group: "Дети", time: "16:00-17:30" }] },
        "Октябрьское": { "Понедельник": [{ group: "Танцы", time: "17:00-18:30" }], "Среда": [{ group: "Танцы", time: "17:00-18:30" }] }
    };
    
    const allDays = ["Понедельник","Вторник","Среда","Четверг","Пятница","Суббота","Воскресенье"];
    for(let b in scheduleData){
        allDays.forEach(d => { if(!scheduleData[b][d]) scheduleData[b][d] = []; });
    }
    
    const galleryItems = [
        { type: "img", src: "https://picsum.photos/id/106/400/250", title: "Выступление ансамбля" },
        { type: "img", src: "https://picsum.photos/id/169/400/250", title: "Репетиция" },
        { type: "video", src: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4", title: "Танец 'Хайтарма'" }
    ];
    
    const faqData = [
        { q: "Как записаться в ансамбль?", a: "Заполните форму на странице «Заявка», и мы свяжемся с вами." },
        { q: "С какого возраста принимают?", a: "Принимаем детей от 6 лет. Есть взрослые группы от 18 лет." },
        { q: "Нужна ли специальная подготовка?", a: "Нет, главное — желание. Наши педагоги научат всему с нуля." },
        { q: "Сколько стоят занятия?", a: "Уточняйте у администратора вашего филиала. Есть система скидок." },
        { q: "Как часто проходят выступления?", a: "Ансамбль участвует в фестивалях 4-5 раз в год." }
    ];
    
    let currentBranch = "Симферополь";
    
    function renderSchedule() {
        const data = scheduleData[currentBranch];
        let html = '';
        for(let day of allDays) {
            const lessons = data[day] || [];
            html += `<div class="schedule-day"><div class="day-title">${day}</div>`;
            if(lessons.length === 0) html += `<div class="lesson-item"><span>Нет занятий</span></div>`;
            else lessons.forEach(ls => {
                html += `<div class="lesson-item"><span class="lesson-group">${ls.group}</span><span>${ls.time}</span></div>`;
            });
            html += `</div>`;
        }
        document.getElementById('schedule-details').innerHTML = html;
    }
    
    function loadScheduleUI() {
        const branches = Object.keys(scheduleData);
        document.getElementById('branch-buttons').innerHTML = branches.map(b => `<button class="branch-btn ${b===currentBranch?'active':''}" data-branch="${b}">${b}</button>`).join('');
        document.querySelectorAll('.branch-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                currentBranch = btn.dataset.branch;
                renderSchedule();
                document.querySelectorAll('.branch-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
            });
        });
        renderSchedule();
    }
    
    function loadNews() {
        document.getElementById('news-container').innerHTML = newsData.map(n => `<div class="news-card"><h3>${n.title}</h3><div class="date"><i class="far fa-calendar-alt"></i> ${n.date}</div><p>${n.desc}</p></div>`).join('');
    }
    
    function loadBio() {
        const cont = document.getElementById('bio-container');
        cont.innerHTML = bioData.map((b, idx) => `<div class="bio-card" data-idx="${idx}"><img class="bio-img" src="${b.img}"><h3>${b.name}</h3><div class="bio-role">${b.role}</div><div class="bio-mini-desc">${b.mini}</div></div>`).join('');
        document.querySelectorAll('.bio-card').forEach(card => {
            card.addEventListener('click', () => {
                const p = bioData[card.dataset.idx];
                document.getElementById('modalName').innerText = p.name;
                document.getElementById('modalFullInfo').innerHTML = `<strong>${p.role}</strong><br>${p.full}`;
                document.getElementById('bioModal').style.display = 'flex';
            });
        });
    }
    
    function loadGallery() {
        document.getElementById('gallery-container').innerHTML = galleryItems.map(i => i.type==='img' ? `<div class="gallery-item"><img src="${i.src}"><div class="gallery-caption">${i.title}</div></div>` : `<div class="gallery-item"><video controls src="${i.src}"></video><div class="gallery-caption">${i.title}</div></div>`).join('');
    }
    
    function loadFaq() {
        const container = document.getElementById('faq-container');
        container.innerHTML = faqData.map((item, idx) => `
            <div class="faq-item" data-idx="${idx}">
                <div class="faq-question">${item.q} <i class="fas fa-chevron-down"></i></div>
                <div class="faq-answer"><p>${item.a}</p></div>
            </div>
        `).join('');
        document.querySelectorAll('.faq-item').forEach(item => {
            item.querySelector('.faq-question').addEventListener('click', () => item.classList.toggle('active'));
        });
    }
    
    document.getElementById('applyForm').addEventListener('submit', (e) => {
        e.preventDefault();
        document.getElementById('formMessage').innerHTML = '<span style="color:#e6c87e;">✅ Заявка отправлена! Мы свяжемся с вами.</span>';
        e.target.reset();
        setTimeout(() => document.getElementById('formMessage').innerHTML = '', 3000);
    });
    
    // ========= УПРАВЛЕНИЕ СТРАНИЦАМИ =========
    function switchPage(pageId) {
        document.querySelectorAll('.page').forEach(p => p.classList.remove('active-page'));
        document.getElementById(`${pageId}-page`).classList.add('active-page');
        
        document.querySelectorAll('.nav-menu a').forEach(link => {
            link.classList.remove('active');
            if(link.dataset.page === pageId) link.classList.add('active');
        });
        
        localStorage.setItem('hayalActivePage', pageId);
        
        if(pageId === 'news') loadNews();
        if(pageId === 'bio') loadBio();
        if(pageId === 'schedule') loadScheduleUI();
        if(pageId === 'gallery') loadGallery();
        if(pageId === 'faq') loadFaq();
        if(pageId === 'home' && window.swiper) setTimeout(() => window.swiper.update(), 100);
        
        window.scrollTo({ top: 0 });
        
        // Закрываем мобильное меню
        document.getElementById('navMenu').classList.remove('show');
        document.getElementById('burgerBtn').classList.remove('active');
    }
    
    // Навигация
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            switchPage(link.dataset.page);
        });
    });
    
    // Красивая бургер-кнопка
    const burger = document.getElementById('burgerBtn');
    const navMenu = document.getElementById('navMenu');
    
    burger.addEventListener('click', () => {
        navMenu.classList.toggle('show');
        burger.classList.toggle('active');
    });
    
    // Восстановление страницы
    const savedPage = localStorage.getItem('hayalActivePage');
    if(savedPage && ['home','news','bio','schedule','apply','gallery','faq'].includes(savedPage)) {
        switchPage(savedPage);
    } else {
        switchPage('home');
    }
    
    // Модалка
    document.querySelector('.close-modal').addEventListener('click', () => document.getElementById('bioModal').style.display = 'none');
    window.addEventListener('click', (e) => { if(e.target === document.getElementById('bioModal')) document.getElementById('bioModal').style.display = 'none'; });
    
    // Swiper
    window.swiper = new Swiper('.mySwiper', { 
        loop: true, 
        autoplay: { delay: 3000 }, 
        pagination: { el: '.swiper-pagination' }, 
        navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' } 
    });
    
    loadNews(); loadBio(); loadScheduleUI(); loadGallery(); loadFaq();