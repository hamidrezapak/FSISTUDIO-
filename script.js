lucide.createIcons();

// راه‌اندازی صحنه سه‌بعدی شهری
const container = document.getElementById('canvas-container');
const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x050811, 0.015);

const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 1, 1000);
camera.position.set(0, 22, 55);

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);
container.appendChild(renderer.domElement);

const ambientLight = new THREE.AmbientLight(0x1a2b4c, 1.3);
scene.add(ambientLight);

const dirLight = new THREE.DirectionalLight(0xd4af37, 1.6);
dirLight.position.set(20, 40, 20);
scene.add(dirLight);

// رندر ساختمان‌های سه‌بعدی
const cityGroup = new THREE.Group();
const buildingGeo = new THREE.BoxGeometry(1, 1, 1);
const buildingMat = new THREE.MeshLambertMaterial({ color: 0x0f1c30 });
const wireframeMat = new THREE.LineBasicMaterial({ color: 0x00f0ff, transparent: true, opacity: 0.18 });

const gridCount = 26;
const spacing = 3.6;

for (let x = -gridCount / 2; x < gridCount / 2; x++) {
  for (let z = -gridCount / 2; z < gridCount / 2; z++) {
    const height = Math.random() * 14 + 2;
    const mesh = new THREE.Mesh(buildingGeo, buildingMat);
    mesh.position.set(x * spacing + (Math.random() - 0.5), height / 2, z * spacing + (Math.random() - 0.5));
    mesh.scale.set(2.4, height, 2.4);

    const edges = new THREE.EdgesGeometry(buildingGeo);
    const line = new THREE.LineSegments(edges, wireframeMat);
    line.scale.copy(mesh.scale);
    line.position.copy(mesh.position);

    cityGroup.add(mesh);
    cityGroup.add(line);
  }
}
scene.add(cityGroup);

const gridHelper = new THREE.GridHelper(200, 50, 0xd4af37, 0x112233);
scene.add(gridHelper);

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

function animate() {
  requestAnimationFrame(animate);
  cityGroup.rotation.y += 0.0004;
  renderer.render(scene, camera);
}
animate();

// انیمیشن‌های اسکرول با GSAP
gsap.registerPlugin(ScrollTrigger);

gsap.to(camera.position, {
  y: 6,
  z: 12,
  scrollTrigger: {
    trigger: "body",
    start: "top top",
    end: "bottom bottom",
    scrub: 1.5
  }
});

gsap.to(cityGroup.rotation, {
  y: 0.5,
  scrollTrigger: {
    trigger: "body",
    start: "top top",
    end: "bottom bottom",
    scrub: 2
  }
});

// فیلتر دسته‌بندی محصولات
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
        gsap.fromTo(card, { opacity: 0, scale: 0.92 }, { opacity: 1, scale: 1, duration: 0.35 });
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// مدیریت مودال‌ها
const modal = document.getElementById('infoModal');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');

function openModal(title, desc) {
  modalTitle.innerText = title;
  modalDesc.innerText = desc;
  modal.style.display = 'flex';
}

function closeModal() {
  modal.style.display = 'none';
}

window.onclick = function(e) {
  if (e.target === modal) closeModal();
};

// ثبت فرم
function handleFormSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('senderName').value;
  alert(`درخواست شما با موفقیت ثبت شد، جناب آقای/سرکار خانم ${name}. کارشناسان استودیو FSI به زودی با شما تماس خواهند گرفت.`);
  e.target.reset();
}
