if (window.lucide) lucide.createIcons();

// ==========================================
// 1. Scene, Camera & WebGL Renderer Setup
// ==========================================
const container = document.getElementById('canvas-container');
const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x03060f, 0.012);

const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 1, 1000);
camera.position.set(0, 50, 105);

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
if (container) container.appendChild(renderer.domElement);

// Lighting
const ambientLight = new THREE.AmbientLight(0x182436, 1.5);
scene.add(ambientLight);

const dirLight = new THREE.DirectionalLight(0x00f0ff, 2.0);
dirLight.position.set(50, 100, 50);
scene.add(dirLight);

const goldLight = new THREE.PointLight(0xd4af37, 3, 200);
goldLight.position.set(-35, 30, -25);
scene.add(goldLight);

// ==========================================
// 2. Tehran Urban Cadastral & Digital Twin Engine
// ==========================================
const tehranGroup = new THREE.Group();

const buildingGeo = new THREE.BoxGeometry(1, 1, 1);
const darkMat = new THREE.MeshStandardMaterial({
  color: 0x08101d,
  roughness: 0.2,
  metalness: 0.85
});

const buildingCount = 220;
const instancedBuildings = new THREE.InstancedMesh(buildingGeo, darkMat, buildingCount);
const dummy = new THREE.Object3D();

let bIdx = 0;
for (let x = -11; x <= 11; x++) {
  for (let z = -5; z <= 5; z++) {
    if (Math.abs(x) < 2 && Math.abs(z) < 2) continue; // Space for landmarks
    const posX = x * 8.5 + (Math.random() - 0.5) * 3.5;
    const posZ = z * 8.5 + (Math.random() - 0.5) * 3.5;
    const height = Math.random() * 24 + 5;

    dummy.position.set(posX, height / 2, posZ);
    dummy.scale.set(5.8, height, 5.8);
    dummy.updateMatrix();
    instancedBuildings.setMatrixAt(bIdx++, dummy.matrix);
  }
}
tehranGroup.add(instancedBuildings);

// Milad Tower
const miladGroup = new THREE.Group();
const shaftGeo = new THREE.CylinderGeometry(0.7, 1.5, 50, 16);
const shaftMat = new THREE.MeshStandardMaterial({ color: 0x1a283a, metalness: 0.9, roughness: 0.15 });
const shaft = new THREE.Mesh(shaftGeo, shaftMat);
shaft.position.y = 25;

const headGeo = new THREE.CylinderGeometry(4.4, 2.2, 7, 16);
const headMat = new THREE.MeshBasicMaterial({ color: 0x00f0ff, wireframe: true });
const head = new THREE.Mesh(headGeo, headMat);
head.position.y = 42;

const spireGeo = new THREE.CylinderGeometry(0.1, 0.4, 18, 8);
const spire = new THREE.Mesh(spireGeo, shaftMat);
spire.position.y = 54;

miladGroup.add(shaft, head, spire);
miladGroup.position.set(-22, 0, -18);
tehranGroup.add(miladGroup);

// Azadi Monument
const azadiGroup = new THREE.Group();
const azadiGeo = new THREE.ConeGeometry(7.5, 14, 4, 1, true);
const azadiMat = new THREE.MeshBasicMaterial({ color: 0xd4af37, wireframe: true });
const azadi = new THREE.Mesh(azadiGeo, azadiMat);
azadi.position.set(22, 7, 8);
azadi.rotation.y = Math.PI / 4;
azadiGroup.add(azadi);
tehranGroup.add(azadiGroup);

// Traffic & Data Flow Particles
const pCount = 800;
const pGeo = new THREE.BufferGeometry();
const pPos = new Float32Array(pCount * 3);

for (let i = 0; i < pCount * 3; i += 3) {
  pPos[i] = (Math.random() - 0.5) * 200;
  pPos[i + 1] = 0.4;
  pPos[i + 2] = (Math.random() - 0.5) * 150;
}
pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));

const pMat = new THREE.PointsMaterial({
  color: 0x00f0ff,
  size: 1.15,
  transparent: true,
  opacity: 0.8
});
const trafficFlow = new THREE.Points(pGeo, pMat);
tehranGroup.add(trafficFlow);

// Radar & Ground Grid
const groundGrid = new THREE.GridHelper(260, 60, 0xd4af37, 0x0b1626);
groundGrid.position.y = 0.1;
tehranGroup.add(groundGrid);

scene.add(tehranGroup);

// ==========================================
// 3. Cinematic Camera Transitions with GSAP
// ==========================================
if (window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);

  // Transition 1: Hero to Platform
  gsap.to(camera.position, {
    scrollTrigger: {
      trigger: "#platform",
      start: "top bottom",
      end: "bottom top",
      scrub: 1.5,
    },
    x: 28,
    y: 22,
    z: 60,
    ease: "power2.inOut"
  });

  // Transition 2: Platform to Products
  gsap.to(tehranGroup.rotation, {
    scrollTrigger: {
      trigger: "#products",
      start: "top bottom",
      end: "bottom top",
      scrub: 2,
    },
    y: Math.PI * 0.45,
    ease: "none"
  });

  // Transition 3: Products to Team
  gsap.to(camera.position, {
    scrollTrigger: {
      trigger: "#team",
      start: "top bottom",
      end: "bottom top",
      scrub: 1.5,
    },
    x: -20,
    y: 38,
    z: 75,
    ease: "power2.inOut"
  });

  // Transition 4: Team to Contact
  gsap.to(camera.position, {
    scrollTrigger: {
      trigger: "#contact",
      start: "top bottom",
      end: "bottom top",
      scrub: 1.5,
    },
    x: 0,
    y: 18,
    z: 48,
    ease: "power2.inOut"
  });
}

// ==========================================
// 4. Real-time Render Loop & Resize
// ==========================================
const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);
  const elapsed = clock.getElapsedTime();

  head.rotation.y = elapsed * 0.55;
  trafficFlow.position.x = Math.sin(elapsed * 0.2) * 8;

  renderer.render(scene, camera);
}
animate();

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// ==========================================
// 5. Product Category Filtering
// ==========================================
const tabBtns = document.querySelectorAll('.tab-btn');
const productCards = document.querySelectorAll('.product-card');

tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    tabBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.getAttribute('data-filter');

    productCards.forEach(card => {
      const cat = card.getAttribute('data-category');
      if (filter === 'all' || cat === filter) {
        card.style.display = 'flex';
        if (window.gsap) gsap.fromTo(card, { opacity: 0, scale: 0.92 }, { opacity: 1, scale: 1, duration: 0.35 });
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// ==========================================
// 6. Comprehensive Team Resume Data & Modal Engine
// ==========================================
const teamData = {
  hp: {
    name: "حمیدرضا پاک‌نژاد",
    avatar: "HP",
    role: "مدیر توسعه AI و فناوری",
    bio: "معمار خطوط لوله هوش مصنوعی، مدرس مباحث هوش مصنوعی سازمانی و توسعه‌دهنده پلتفرم‌های تعاملی و دوقلوی دیجیتال. راهبر توسعه فنی پایپ‌لاین‌های GeoAI و RAG فارسی در استودیو FSI.",
    skills: ["هوش مصنوعی و یادگیری عمیق", "مهندسی پرامپت سازمانی", "توسعه وب و رابط‌های 3D WebGL", "معماری سامانه‌های هوشمند", "تحلیل و پردازش داده‌های مکانی"],
    projects: "معماری موتور استنادی CityGPT، پیاده‌سازی زیرساخت لایدار و پردازش بلادرنگ جریان‌های شهری."
  },
  af: {
    name: "علیرضا فاریابی",
    avatar: "AF",
    role: "مدیر ارشد اجرایی (CEO)",
    bio: "کارشناس ارشد آمایش شهری؛ راهبر طرح‌های توسعه و کالبدی شهری، هدایت استراتژیک پروژه‌های آمایش و تحلیل‌های فضایی پیشرفته در مقیاس‌های کلان شهری و منطقه‌ای.",
    skills: ["مدیریت استراتژیک UrbanTech", "آمایش و برنامه‌ریزی شهری", "تحلیل فضایی و کالبدی", "مذاکرات سازمانی B2G"],
    projects: "راهبری پروژه‌های مشترک سازمانی، توسعه اکوسیستم خدمات شهرداری هوشمند و هدایت پیاده‌سازی طرح‌های تفصیلی."
  },
  ma: {
    name: "محسن عباس‌نژاد جلوگیر",
    avatar: "MA",
    role: "راهبر ارشد تاب‌آوری و مسکن",
    bio: "دکتری برنامه‌ریزی شهری دانشگاه تهران؛ پژوهشگر تخصصی تاب‌آوری کالبدی شهرها، مؤلف کتاب‌های تخصصی حوزه مسکن و پیشگام در ادغام مدل‌های هوش مصنوعی با شبیه‌سازی بحران.",
    skills: ["مدل‌سازی تاب‌آوری شهری", "سیاست‌گذاری مسکن", "شبیه‌سازی حوادث و بحران کالبدی", "پژوهش و تحلیل داده‌های کلان شهری"],
    projects: "طراحی سناریوهای پلتفرم FSI Resilience Twin و ارزیابی مخاطرات کالبدی بافت‌های فرسوده."
  },
  mj: {
    name: "محمد جوشن‌پور",
    avatar: "MJ",
    role: "مهندس ارشد GIS و مکانیابی",
    bio: "کارشناس ارشد آمایش شهری؛ متخصص ارشد سامانه‌های WebGIS، طراحی پایگاه‌داده‌های مکانی PostGIS، تحلیل‌های پیچیده شبکه معابر و مدل‌های چندمعیاره تصمیم‌گیری فضایی (MCDM).",
    skills: ["زیرساخت WebGIS و CesiumJS", "پایگاه‌داده‌های مکانی PostGIS", "تحلیل شبکه و مکانیابی بهینه", "پردازش تصاویر سنجش از دور"],
    projects: "پیاده‌سازی لایه ژئودتیک کاداستر شهری و اتصال وب‌سرویس‌های جغرافیایی شهرداری به دوقلوی دیجیتال."
  }
};

const modal = document.getElementById('globalModal');
const modalBody = document.getElementById('modalBody');

function openMemberModal(memberKey) {
  const m = teamData[memberKey];
  if (!m || !modalBody) return;

  const skillsHtml = m.skills.map(s => `<span class="skill-tag">${s}</span>`).join('');

  modalBody.innerHTML = `
    <div class="profile-header">
      <div class="profile-avatar">${m.avatar}</div>
      <div class="profile-info">
        <h3>${m.name}</h3>
        <span class="profile-role">${m.role}</span>
      </div>
    </div>
    <div class="profile-section-title">بیوگرافی و سوابق تخصصی:</div>
    <p class="profile-text">${m.bio}</p>
    <div class="profile-section-title">حوزه‌های مهارت و تخصص:</div>
    <div class="skill-tags">${skillsHtml}</div>
    <div class="profile-section-title">نقش در اکوسیستم FSI:</div>
    <p class="profile-text">${m.projects}</p>
  `;

  modal.style.display = 'flex';
}

function openProductModal(title, subtitle, desc) {
  if (!modalBody) return;
  modalBody.innerHTML = `
    <h3 style="color: var(--gold); font-size: 1.4rem; margin-bottom: 6px;">${title}</h3>
    <span style="color: var(--cyan); font-size: 0.9rem; font-weight: 600; display: block; margin-bottom: 1.2rem;">${subtitle}</span>
    <div class="profile-section-title">تشریح عملکرد و دستاورد سازمانی:</div>
    <p class="profile-text">${desc}</p>
  `;
  modal.style.display = 'flex';
}

function closeModal() {
  if (modal) modal.style.display = 'none';
}

window.onclick = function(e) {
  if (e.target === modal) closeModal();
};

function handleFormSubmit(e) {
  e.preventDefault();
  const nameInput = document.getElementById('senderName');
  const name = nameInput ? nameInput.value : '';
  alert(`درخواست شما با موفقیت ثبت شد، جناب آقای/سرکار خانم ${name}. کارشناسان استودیو FSI به زودی با شما تماس خواهند گرفت.`);
  e.target.reset();
}
