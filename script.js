const burger = document.querySelector('.burger-menu');
const nav = document.querySelector('.navbar');
const links = document.querySelectorAll('.nav-link');

if (burger) {
    burger.addEventListener('click', () => {
        burger.classList.toggle('active');
        nav.classList.toggle('active');
        
        
        if (nav.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }
    });

   
    links.forEach(link => {
        link.addEventListener('click', () => {
            burger.classList.remove('active');
            nav.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    });
}

window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (header) { 
        if (window.scrollY > 50) {
            header.classList.add('header-scrolled');
        } else {
            header.classList.remove('header-scrolled');
        }
    }
});



const form = document.querySelector('form');

if (form) {
    form.addEventListener('submit', function(e) {
        e.preventDefault();

        const nameInput = form.querySelector('input[type="text"]');
        const phoneInput = form.querySelector('input[type="tel"]');
        const msgInput = form.querySelector('textarea');

        const name = nameInput ? nameInput.value : "Не вказано";
        const phone = phoneInput ? phoneInput.value : "Не вказано";
        const message = msgInput ? msgInput.value : "Без повідомлення";

        const botToken = '8015846628:AAEQ-Mpvhz6mPu6AQXkueE0pTdtIvca4LW8'; 
        const chatId = '632828797';
        const text = `
🚘 *НОВА ЗАЯВКА (CHOLAK)* 🚘
____________________________
👤 *Клієнт:* ${name}
📞 *Телефон:* ${phone}
💬 *Повідомлення:* ${message}
        `;

        const url = `https://api.telegram.org/bot${botToken}/sendMessage`;
        
        const btn = form.querySelector('button');
        const originalText = btn.innerText;
        btn.innerText = 'ВІДПРАВКА...';

        fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                chat_id: chatId,
                text: text,
                parse_mode: 'Markdown'
            })
        })
        .then(response => {
            if (response.ok) {
                btn.innerText = 'УСПІШНО! ✔';
                form.reset();
                setTimeout(() => { btn.innerText = originalText; }, 3000);
                alert("Заявку відправлено! Ми скоро зв'яжемося з вами.");
            } else {
                btn.innerText = 'ПОМИЛКА ❌';
                alert("Помилка Telegram. Перевірте токен.");
            }
        })
        .catch(error => {
            console.error('Error:', error);
            btn.innerText = 'ПОМИЛКА МЕРЕЖІ';
        });
    });
}


const cars = [
    { 
        name: "Rolls Royce Spectre", 
        project_name: "MAMMON'S CHARIOT",
        cat: ["exclusive"], 
        img: "img/rolls2.jpg",
        hp: "680 HP",
        sec: "4.5s",
        speed: "250 km/h",
        badge: "PURE GOLD",
        gallery: ["img/rolls2.jpg","img/rolls3.jpg", "img/rolls7.jpg", "img/rolls6.jpg", "img/rolls4.jpg", "img/rolls5.jpg"], 
        description: "Перший повністю електричний Rolls-Royce, перетворений на витвір мистецтва. Решітка радіатора покрита справжнім золотом 24K, салон перешитий шкірою рідкісної породи. Кузов із кованого карбону з вплетеним золотом, білосніжний салон та 24-дюймові диски. A зоряне небо на стелі імітує сузір'я дня заснування бренду."
    },
    { 
        name: "BMW M5 G90", 
        project_name: "Egoist",
        cat: ["sport"], 
        img: "img/bmw.jpg",
        hp: "850 HP",
        sec: "2.7s",
        speed: "350+ km/h",
        badge: "Carbon fiber",
        gallery: ["img/bmw.jpg","img/bmw22.jpg","img/bmw23.jpg","img/bmw24.jpg","img/bmw25.jpg"],
        description: "Гібридний монстр отримав пакет P850, де холодний сірий кузов пронизують нитки мідного карбону на дзеркалах, повітрозабірниках та масивному дифузорі. Під капотом форсоване серце, приховане під ексклюзивною карбоновою кришкою. Повний карбоновий обвіс, ковані диски та збільшена турбіна."
    },

    { 
        name: "Bentley Continental GT", 
        project_name: "BLOOD",
        cat: ["sport"], 
        img: "img/bentley.jpg",
        hp: "750 HP",
        sec: "3.3s",
        speed: "340+ km/h",
        badge: "V8 BiTURBO",
        gallery: ["img/bentley.jpg","img/bentley1.jpg","img/entley3.jpg","img/bentley4.jpg"],
        description: "Аристократ, що скинув маску стриманості. Глибокий рубіновий колір кузова контрастує з карбоновими 'зябрами', накладками на дзеркала та масивним заднім дифузором. Чорні ковані диски додають образу спортивної злості. Розкішний гран-турер, готовий домінувати на будь-якій трасі."
    },

    { 
        name: "Bugatti W16 Mistrial", 
        project_name: "OPEN WOUND",
        cat: ["exclusive"], 
        img: "img/bugatti.jpg",
        hp: "1600 HP",
        sec: "2.4s",
        speed: "420+ km/h",
        badge: "W16",
        gallery: ["img/bugatti.jpg","img/bugatti2.jpg","img/bugatti3.jpg","img/bugatti4.jpg"],
        description: "Гіперкар, що виходить за межі реальності. Кузов одягнений у повний карбоновий пакет Centuria з агресивними аеродинамічними елементами та акцентними лініями кольору Tiffany Blue. Салон поєднує глибоку чорну алькантару з яскравою бірюзою. Швидкість, яка перехоплює подих ще до натискання на педаль."
    },

    { 
        name: "Maserati MC20", 
        project_name: "The Trident",
        cat: ["exclusive"], 
        img: "img/maserati.jpg",
        hp: "720 HP",
        sec: "2.7s",
        speed: "354 km/h",
        badge: "Butterfly Doors",
        gallery: ["img/maserati.jpg","img/maserati2.jpg","img/maserati3.jpg","img/maserati4.jpg","img/maserati5.jpg","img/maserati6.jpg"],
        description: "Ексклюзивна серія на честь ле-манівських перемог. Кузов повністю замінено на карбоновий монокок із новою оптикою, повітрозабірниками на даху та масивним антикрилом. Кокпіт оповитий алькантарою та карбоном."
    },

    { 
        name: "Tesla Cibertrack", 
        project_name: "DIGITAL APOCALYPSE",
        cat: ["exclusive"], 
        img: "img/cibertrac.jpg",
        hp: "845 HP",
        sec: "2.6s",
        speed: "210 km/h",
        badge: "STAINLESS STEEL",
        gallery: ["img/cibertrac.jpg","img/cibertrac2.jpg","img/cibertrac3.jpg","img/cibertrac4.jpg","img/cibertrac5.jpg","img/cibertrac6.jpg"],
        description: "Посилена підвіска, броньоване скло, спеціальне матове покриття кузова, повний widebody-кіт із карбоновими розширювачами арок, накладками та унікальними аеро-дисками. Інтер'єр перешито у контрастну шкіру з неоновим рядком."
    },
    { 
        name: "Audi RS7", 
        project_name: "Copperhead",
        cat: ["sport"], 
        img: "img/audi2.jpg",
        hp: "780 HP",
        sec: "3.0s",
        speed: "330+ km/h",
        badge: "Quattro Power",
        gallery: ["img/audi2.jpg","img/audirs1.jpg","img/audirs3.jpg","img/audirs4.jpg","img/audirs5.jpg","img/audirs6.jpg"],
        description: "'Сірий кардинал' із вибуховим характером. Кузов у легендарному Nardo Grey підкреслено карбоном з мідними акцентами та величезними кованими дисками. Але справжня магія всередині: салон повністю перешитий у шкіру кольору Mandarin, створюючи ефект розпеченої лави. Бізнес-клас, готовий до треку."
    },
    { 
        name: "BMW XM", 
        project_name: "VENOM",
        cat: ["suv"], 
        img: "img/xm.jpg",
        hp: "748 HP",
        sec: "3.8s",
        speed: "290 km/h",
        badge: "HYBRID POWER",
        gallery: ["img/xm.jpg","img/xm2.jpg","img/xm3.jpg","img/xm4.jpg","img/xm5.jpg","img/xm6.jpg"],
        description: "Зухвалий експеримент із кольором. Кузов вкрито унікальним градієнтом, що плавно переходить від глибокого чорного до насиченого м'ятного. Агресивний карбоновий обвіс та ковані аеро-диски підкреслюють масивність, а салон повністю занурює у світ 'Mint Green'. Монстр, від якого неможливо відвести погляд."
    },
    { 
        name: "Bentley Bentayga Speed", 
        project_name: "DUNE",
        cat: ["suv"], 
        img: "img/bentley2.jpg",
        hp: "900 HP",
        sec: "3.5s",
        speed: "320 km/h",
        badge: "FD.15 Wheels",
        gallery: ["img/bentley2.jpg","img/bentley22.jpg","img/bentley23.jpg","img/bentley24.jpg","img/bentley25.jpg"],
        description: "Аристократ у бойовому обладунку. Кузов кольору Matte Bronze одягнений у повний карбоновий widebody-кіт із масивним капотом. Салон створює вибуховий контраст завдяки шкірі кольору Mandarin, перетворюючи інтер'єр на енергетичне ядро автомобіля. Розкіш, що не боїться бути брутальною."
    },
    { 
        name: "Mercedes G63 AMG", 
        project_name: "GRONOS",
        cat: ["suv"], 
        img: "img/g63.jpg",
        hp: "850 HP",
        sec: "3.5s",
        speed: "310 km/h",
        badge: "SUICIDE DOORS",
        gallery: ["img/g63.jpg","img/g632.jpg","img/g633.jpg","img/g634.jpg","img/g635.jpg","img/g636.jpg","img/g637.jpg"],
        description: "Легендарний 'Кубик' у виконанні Gronos. Задні двері, що відкриваються проти руху, eксклюзивна серія з унікальним 'синім карбоном', вплетеним у кожну деталь кузова та інтер'єру. Білосніжний салон із блакитною діамантовою прострочкою та карбоновими вставками створює атмосферу океанської яхти. Статус, що не потребує доказів."
    },
    { 
        name: "Audi RSQ8", 
        project_name: "BLACK MAMBA",
        cat: ["suv"], 
        img: "img/audi.jpg",
        hp: "780 HP",
        sec: "3.3s",
        speed: "300 km/h",
        badge: "RS Tuned",
        gallery: ["img/audi.jpg","img/audi22.jpg","img/audi23.jpg","img/audi24.jpg","img/audi25.jpg","img/audi26.jpg","img/audi27.jpg"],
        description: "Чорний глянець із золотим характером. Глибокий чорний колір кузова підкреслено витонченою золотою лінією та агресивним карбоном. Інтер'єр у кольорі Vibrant Yellow заряджає адреналіном ще до запуску двигуна. Ідеальний баланс між діловим стилем та трековою агресією."
    },
    { 
        name: "Cadillac Escalade", 
        project_name: "White Walker",
        cat: ["suv"], 
        img: "img/cadilac.jpg",
        hp: "682 HP",
        sec: "4.4s",
        speed: "250 km/h",
        badge: "26-inch Wheels",
        gallery: ["img/cadilac.jpg","img/cadilac2.jpg","img/cadilac3.jpg","img/cadilac4.jpg"],
        description: "Американський монументалізм. Білосніжний велетень отримав карбонові розширювачі арок та масивні 26-дюймові диски, що заповнюють простір. Інтер'єр, перешитий у шкіру кольору 'Desert Sand' із ромбовидною стібкою, перетворює салон на приватний бізнес-джет. Розкіш без компромісів у розмірах."
    },
    { 
        name: "Range Rover (L460)", 
        project_name: "Black Protocol",
        cat: ["suv"], 
        img: "img/rover.jpg",
        hp: "620 HP",
        sec: "4.3s",
        speed: "280 km/h",
        badge: "VIP Lounge",
        gallery: ["img/rover.jpg","img/rover2.jpg","img/rover3.jpg","img/rover4.jpg","img/rover5.jpg"],
        description: "Британська аристократія у карбоновому фраку. Стриманий чорний кузов доповнено аеродинамічним обвісом та фірмовими 'зябрами'. Салон — це витончена гра контрастів: поєднання білої та чорної шкіри найвищого ґатунку створює атмосферу сучасної класики. Елегантність, яка диктує правила."
    },
    { 
        name: "Porsche 911 Turbo S", 
        project_name: "ALIENS",
        cat: ["sport"], 
        img: "img/porsh.jpg",
        hp: "900 HP",
        sec: "2.5 s",
        speed: "340 km/h",
        badge: "CABRIOLET",
        gallery: ["img/porsh.jpg","img/porsh2.jpg","img/porsh33.jpg","img/porsh34.jpg","img/porsh35.jpg","img/porsh36.jpg"],
        description: "Адреналін під відкритим небом. Білосніжний кузов у агресивному карбоновому обвісі P9LM EVO, доповнений дисками та деталями у кольорі 'Velvet Purple'. Інтер'єр продовжує цю гру контрастів: біла шкіра з фіолетовими акцентами на кермі та сидіннях. Спорткар, що змушує серце битися частіше."
    },
    { 
        name: "Mercedes-AMG GT 63 S", 
        project_name: "Acid Rain",
        cat: ["sport"], 
        img: "img/mersedes2.jpg",
        hp: "880 HP",
        sec: "2.8s",
        speed: "320+ km/h",
        badge: "Hybrid V8",
        gallery: ["img/mersedes2.jpg","img/mersedes3.jpg","img/mersedes4.jpg","img/mersedes5.jpg","img/mersedes6.jpg"],
        description: "Агресія у чистому вигляді. Матовий зелений кузов 'Green Hell' підкреслено карбоновим антикрилом та жовтими рейсинговими лініями. Інтер'єр продовжує тему драйву: чорна алькантара з яскраво-жовтими акцентами та ременями безпеки. Автомобіль, що змушує асфальт плавитися."
    },
    { 
        name: "Ferrari Roma", 
        project_name: "Wasp",
        cat: ["sport"], 
        img: "img/ferrari.jpg",
        hp: "710 HP",
        sec: "3.1s",
        speed: "330+ km/h",
        badge: "Stallone Kit",
        gallery: ["img/ferrari.jpg","img/ferrari2.jpg","img/ferrari3.jpg","img/ferrari4.jpg","img/ferrari5.jpg"],
        description: "Італійська експресія в карбоновому обрамленні. Яскравий жовтий кузов отримав агресивний аеродинамічний обвіс: передній спліттер, бічні 'юбки' та дифузор. Інтер'єр продовжує тему національної гордості, чорна алькантара з жовтими акцентами та смугою італійського прапора. Емоція, що застигла в металі."
    },
    { 
        name: "Rolls Royce Cullinan", 
        project_name: "DUBAI POLICE",
        cat: ["exclusive"], 
        img: "img/Rolls.jpg",
        hp: "600 HP",
        sec: "4.5s",
        speed: "280 km/h",
        badge: "V12 Patrol",
        gallery: ["img/Rolls.jpg","img/Rolls1.jpg","img/Rolls33.jpg","img/Rolls34.jpg","img/Rolls35.jpg"],
        description: "Найрозкішніший вартівник порядку. Білосніжний кузов із повним вайдбоді-кітом, карбоновим спойлером та спеціальною зеленою графікою. Інтер'єр у білій преміальній шкірі з блакитним кантом нагадує каюту яхти. Авторитет, вбраний у бездоганний костюм високої моди."
    },
    { 
        name: "Lamborghini Urus", 
        project_name: "Golden Knight",
        cat: ["exclusive"], 
        img: "img/Urus.jpg",
        hp: "810 HP",
        sec: "2.9s",
        speed: "323 km/h",
        badge: "SUPER SUV",
        gallery: ["img/Urus.jpg","img/Urus2.jpg","img/Urus3.jpg","img/Urus4.jpg"],
        description: "Золотий лицар доріг. Екстремальний обвіс Venatus, розширені арки та унікальні аеродинамічні диски-моноблоки у кольорі кузова. Контрастний білосніжний салон із карбоновим кермом підкреслює статус. Цей хижак народжений не ховатися, а сяяти в променях власної слави."
    }
];




const grid = document.getElementById('car-grid');
const filterBtns = document.querySelectorAll('.filter-btn');
const modal = document.getElementById('car-modal');
const closeModalBtn = document.querySelector('.close-modal');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');
const modalImg = document.getElementById('modal-img');

let currentCar = null;
let currentImgIndex = 0;


function render(category) {
    grid.innerHTML = '';
    
    const filteredCars = cars.filter(car => {
        if (category === 'all') return true;
        return car.cat.includes(category);
    });

    filteredCars.forEach((car) => {
        const originalIndex = cars.indexOf(car);

        const imgPath = car.img; 

        const carHTML = `
            <div class="car-card" onclick="openModal(${originalIndex})">
                <div class="car-image-box">
                    <img src="${imgPath}" alt="${car.name}" onerror="this.src='https://via.placeholder.com/400x500/111/fff?text=${car.name}'">
                    <div class="car-badge">${car.badge}</div>
                </div>
                
                <div class="car-details">
                    <div class="car-text-content">
                        <h3>${car.project_name}</h3>
                        <p class="car-model">${car.name}</p>
                        
                        <div class="car-specs">
                            <div class="spec-item">
                                <i class="fa-solid fa-gauge-high"></i>
                                <span>${car.hp}</span>
                            </div>
                            <div class="spec-item">
                                <i class="fa-solid fa-stopwatch"></i>
                                <span>${car.sec}</span>
                            </div>
                        </div>
                    </div>
                    
                    <a href="javascript:void(0)" class="btn-card-action">ДЕТАЛІ <i class="fa-solid fa-arrow-right"></i></a>
                </div>
            </div>
        `;
        grid.innerHTML += carHTML;
    });
}

function openModal(index) {
    currentCar = cars[index];
    currentImgIndex = 0;

    document.getElementById('modal-title').innerText = currentCar.project_name;
    document.getElementById('modal-model').innerText = currentCar.name;
    document.getElementById('modal-hp').innerText = currentCar.hp;
    document.getElementById('modal-sec').innerText = currentCar.sec;
    document.getElementById('modal-speed').innerText = currentCar.speed || "300+ km/h"; 
    document.getElementById('modal-desc').innerText = currentCar.description;
    
    updateGalleryImage();

    if(modal) {
        modal.classList.add('open');
        document.body.style.overflow = 'hidden';
    }
}

function closeModal() {
    if(modal) {
        modal.classList.remove('open');
        document.body.style.overflow = 'auto';
    }
}

function updateGalleryImage() {
    if (currentCar.gallery && currentCar.gallery.length > 0) {
        modalImg.src = currentCar.gallery[currentImgIndex];
    } else {
        modalImg.src = currentCar.img;
    }
}

if(nextBtn) {
    nextBtn.addEventListener('click', () => {
        if (currentCar.gallery && currentCar.gallery.length > 1) {
            currentImgIndex++;
            if (currentImgIndex >= currentCar.gallery.length) {
                currentImgIndex = 0;
            }
            updateGalleryImage();
        }
    });
}

if(prevBtn) {
    prevBtn.addEventListener('click', () => {
        if (currentCar.gallery && currentCar.gallery.length > 1) {
            currentImgIndex--;
            if (currentImgIndex < 0) {
                currentImgIndex = currentCar.gallery.length - 1;
            }
            updateGalleryImage();
        }
    });
}

if(closeModalBtn) {
    closeModalBtn.addEventListener('click', closeModal);
}

if(modal) {
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
}




filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        render(btn.dataset.filter);
    });
});

render('exclusive'); 