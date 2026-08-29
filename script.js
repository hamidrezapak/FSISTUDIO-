:root {
  --bg: #040711;
  --card: rgba(10, 17, 30, 0.75);
  --card-border: rgba(0, 240, 255, 0.15);
  --gold: #d4af37;
  --gold-glow: rgba(212, 175, 55, 0.45);
  --cyan: #00f0ff;
  --cyan-glow: rgba(0, 240, 255, 0.4);
  --text: #f0f4f8;
  --muted: #8e9eb5;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: 'Vazirmatn', sans-serif;
  scroll-behavior: smooth;
}

body {
  background-color: var(--bg);
  color: var(--text);
  overflow-x: hidden;
}

#canvas-container {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  z-index: 0;
  pointer-events: none;
}

.glass-nav {
  position: fixed;
  top: 15px;
  left: 50%;
  transform: translateX(-50%);
  width: 92%;
  max-width: 1240px;
  padding: 0.9rem 1.8rem;
  background: rgba(8, 14, 25, 0.7);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 16px;
  z-index: 100;
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.5);
}

.nav-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.brand {
  display: flex;
  align-items: center;
  gap: 10px;
}

.brand-badge {
  background: linear-gradient(135deg, var(--gold), #ffae19);
  color: #000;
  font-weight: 900;
  padding: 4px 10px;
  border-radius: 8px;
  font-size: 1rem;
}

.brand-name {
  font-weight: 800;
  letter-spacing: 1.5px;
  color: #fff;
}

.nav-links {
  display: flex;
  list-style: none;
  gap: 1.8rem;
  align-items: center;
}

.nav-links a {
  color: var(--muted);
  text-decoration: none;
  font-size: 0.92rem;
  transition: color 0.3s;
}

.nav-links a:hover {
  color: var(--cyan);
}

.btn-gold-sm {
  background: var(--gold);
  color: #000 !important;
  padding: 0.45rem 1.2rem;
  border-radius: 8px;
  font-weight: 700;
  transition: transform 0.2s, box-shadow 0.2s;
}

.btn-gold-sm:hover {
  transform: translateY(-2px);
  box-shadow: 0 0 15px var(--gold-glow);
}

.hero-section {
  position: relative;
  z-index: 10;
  min-height: 100vh;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 6%;
  gap: 2rem;
}

.hero-content {
  max-width: 680px;
  margin-top: 4rem;
}

.badge {
  display: inline-block;
  padding: 0.4rem 1.2rem;
  background: rgba(0, 240, 255, 0.08);
  border: 1px solid var(--cyan);
  border-radius: 50px;
  color: var(--cyan);
  font-size: 0.85rem;
  margin-bottom: 1.5rem;
  box-shadow: 0 0 15px rgba(0, 240, 255, 0.15);
}

.hero-title {
  font-size: 2.9rem;
  line-height: 1.35;
  margin-bottom: 1.4rem;
  font-weight: 900;
}

.gold-gradient {
  background: linear-gradient(120deg, #fff 10%, var(--gold) 60%, #ff9f1c 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.hero-desc {
  font-size: 1.15rem;
  color: var(--muted);
  line-height: 1.85;
  margin-bottom: 2.2rem;
}

.hero-cta {
  display: flex;
  gap: 1.2rem;
}

.btn-gold {
  background: var(--gold);
  color: #000;
  padding: 0.85rem 2rem;
  border-radius: 10px;
  text-decoration: none;
  font-weight: 800;
  border: none;
  cursor: pointer;
  box-shadow: 0 0 20px var(--gold-glow);
  transition: transform 0.2s, box-shadow 0.2s;
}

.btn-gold:hover {
  transform: translateY(-3px);
  box-shadow: 0 0 30px var(--gold-glow);
}

.btn-glass {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.15);
  color: var(--text);
  padding: 0.85rem 2rem;
  border-radius: 10px;
  text-decoration: none;
  font-weight: 600;
  backdrop-filter: blur(10px);
  transition: background 0.3s, border-color 0.3s;
}

.btn-glass:hover {
  background: rgba(255, 255, 255, 0.12);
  border-color: var(--cyan);
}

.glass-card {
  background: var(--card);
  border: 1px solid var(--card-border);
  border-radius: 18px;
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.6);
}

.hero-hud {
  width: 330px;
  padding: 1.8rem;
  margin-top: 4rem;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.hud-header {
  display: flex;
  align-items: center;
  gap: 10px;
  padding-bottom: 10px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  font-size: 0.9rem;
  font-weight: 700;
}

.pulse-dot {
  width: 9px;
  height: 9px;
  background: #00ff88;
  border-radius: 50%;
  box-shadow: 0 0 10px #00ff88;
  animation: pulse 1.8s infinite;
}

@keyframes pulse {
  0% { transform: scale(0.9); opacity: 0.7; }
  50% { transform: scale(1.3); opacity: 1; }
  100% { transform: scale(0.9); opacity: 0.7; }
}

.hud-row {
  display: flex;
  justify-content: space-between;
  font-size: 0.82rem;
  color: var(--muted);
}

.hud-val {
  font-weight: 700;
}

.hud-val.cyan { color: var(--cyan); }
.hud-val.gold { color: var(--gold); }
.hud-val.green { color: #00ff88; }

.hud-progress {
  width: 100%;
  height: 5px;
  background: rgba(255, 255, 255, 0.08);
  border-radius: 3px;
  overflow: hidden;
}

.hud-progress .bar {
  height: 100%;
  background: linear-gradient(90deg, var(--cyan), #0072ff);
}

.hud-progress .gold-bar {
  background: linear-gradient(90deg, var(--gold), #ff7675);
}

.section-container {
  position: relative;
  z-index: 10;
  max-width: 1240px;
  margin: 0 auto;
  padding: 7rem 1.5rem;
}

.section-header {
  text-align: center;
  margin-bottom: 4rem;
}

.section-title {
  font-size: 2.3rem;
  margin-bottom: 0.8rem;
  font-weight: 900;
}

.section-subtitle {
  color: var(--muted);
  font-size: 1.05rem;
}

.layers-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1.5rem;
}

.layer-card {
  background: var(--card);
  border: 1px solid rgba(255, 255, 255, 0.08);
  padding: 2.2rem 1.8rem;
  border-radius: 16px;
  backdrop-filter: blur(12px);
  transition: transform 0.3s, border-color 0.3s, box-shadow 0.3s;
}

.layer-card:hover {
  transform: translateY(-8px);
  border-color: var(--gold);
  box-shadow: 0 15px 30px rgba(212, 175, 55, 0.15);
}

.layer-num {
  font-size: 2.2rem;
  font-weight: 900;
  color: var(--gold);
  opacity: 0.6;
  margin-bottom: 1rem;
}

.filter-tabs {
  display: flex;
  justify-content: center;
  gap: 0.8rem;
  margin-top: 2rem;
  flex-wrap: wrap;
}

.tab-btn {
  background: transparent;
  border: 1px solid rgba(255, 255, 255, 0.15);
  color: var(--muted);
  padding: 0.55rem 1.4rem;
  border-radius: 30px;
  cursor: pointer;
  transition: 0.3s;
  font-weight: 600;
}

.tab-btn.active, .tab-btn:hover {
  background: var(--gold);
  color: #000;
  border-color: var(--gold);
  box-shadow: 0 0 12px var(--gold-glow);
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 2rem;
}

.product-card {
  background: var(--card);
  border: 1px solid rgba(255, 255, 255, 0.08);
  padding: 2.2rem;
  border-radius: 18px;
  backdrop-filter: blur(12px);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  transition: transform 0.3s, border-color 0.3s;
}

.product-card:hover {
  transform: translateY(-6px);
  border-color: var(--cyan);
  box-shadow: 0 15px 35px rgba(0, 240, 255, 0.12);
}

.card-tag {
  align-self: flex-start;
  font-size: 0.78rem;
  color: var(--cyan);
  background: rgba(0, 240, 255, 0.1);
  border: 1px solid rgba(0, 240, 255, 0.25);
  padding: 0.3rem 0.85rem;
  border-radius: 20px;
  margin-bottom: 1.2rem;
  font-weight: 700;
}

.card-btn {
  margin-top: 1.6rem;
  background: none;
  border: 1px solid var(--gold);
  color: var(--gold);
  padding: 0.75rem;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 700;
  transition: background 0.3s, color 0.3s;
}

.card-btn:hover {
  background: var(--gold);
  color: #000;
}

.team-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 2rem;
}

.team-card {
  background: var(--card);
  border: 1px solid rgba(255, 255, 255, 0.08);
  padding: 2.2rem 1.8rem;
  border-radius: 18px;
  text-align: center;
  backdrop-filter: blur(12px);
  transition: transform 0.3s;
}

.team-card:hover {
  transform: translateY(-6px);
}

.highlight-card {
  border-color: var(--gold);
  box-shadow: 0 0 25px rgba(212, 175, 55, 0.15);
}

.avatar-box {
  width: 72px;
  height: 72px;
  border-radius: 50%;
  background: #0d1728;
  color: var(--gold);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.3rem;
  font-weight: 800;
  margin: 0 auto 1.2rem;
  border: 2px solid var(--gold);
  box-shadow: 0 0 15px var(--gold-glow);
}

.role-badge {
  font-size: 0.88rem;
  color: var(--cyan);
  margin-bottom: 0.9rem;
  font-weight: 600;
}

.contact-box {
  background: var(--card);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  padding: 3.5rem;
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: 3.5rem;
  backdrop-filter: blur(16px);
}

.contact-lead {
  color: var(--muted);
  margin: 1rem 0 2rem;
  line-height: 1.8;
}

.info-item {
  display: flex;
  align-items: flex-start;
  gap: 1.2rem;
  margin-bottom: 1.6rem;
}

.info-item i {
  color: var(--gold);
  margin-top: 4px;
}

.info-item .label {
  display: block;
  font-size: 0.85rem;
  color: var(--muted);
}

.info-item .val {
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--text);
  text-decoration: none;
}

.social-links-wrapper {
  margin-top: 2rem;
  padding-top: 1.8rem;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.social-title {
  display: block;
  margin-bottom: 1rem;
  font-size: 0.95rem;
  color: var(--gold);
  font-weight: 700;
}

.social-buttons {
  display: flex;
  gap: 0.8rem;
  flex-wrap: wrap;
}

.social-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.65rem 1.3rem;
  border-radius: 10px;
  text-decoration: none;
  font-size: 0.9rem;
  font-weight: 700;
  transition: transform 0.2s, filter 0.2s;
}

.social-btn.tg { background: #229ED9; color: #fff; }
.social-btn.wa { background: #25D366; color: #fff; }
.social-btn.eitaa { background: #e65c00; color: #fff; }

.social-btn:hover {
  transform: translateY(-3px);
  filter: brightness(1.15);
}

.contact-form-side h3 {
  margin-bottom: 1.5rem;
}

form input, form textarea {
  width: 100%;
  padding: 0.95rem;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 10px;
  color: #fff;
  margin-bottom: 1.2rem;
  outline: none;
  transition: border-color 0.3s;
}

form input:focus, form textarea:focus {
  border-color: var(--cyan);
}

.btn-gold-full {
  width: 100%;
  background: var(--gold);
  color: #000;
  border: none;
  padding: 1rem;
  border-radius: 10px;
  font-weight: 800;
  cursor: pointer;
  box-shadow: 0 0 15px var(--gold-glow);
  transition: transform 0.2s, box-shadow 0.2s;
}

.btn-gold-full:hover {
  transform: translateY(-2px);
  box-shadow: 0 0 25px var(--gold-glow);
}

.footer {
  text-align: center;
  padding: 2.5rem;
  color: var(--muted);
  font-size: 0.85rem;
  border-top: 1px solid rgba(255, 255, 255, 0.06);
  position: relative;
  z-index: 10;
}

.modal {
  display: none;
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0, 0, 0, 0.8);
  z-index: 200;
  align-items: center;
  justify-content: center;
}

.modal-content {
  padding: 2.8rem;
  max-width: 500px;
  width: 90%;
  text-align: center;
  position: relative;
}

.close-btn {
  position: absolute;
  top: 12px;
  left: 18px;
  font-size: 1.8rem;
  cursor: pointer;
  color: var(--muted);
}

@media (max-width: 992px) {
  .hero-section {
    flex-direction: column;
    text-align: center;
    padding-top: 7rem;
  }
  .hero-hud {
    width: 100%;
    max-width: 450px;
    margin-top: 1rem;
  }
  .contact-box {
    grid-template-columns: 1fr;
    padding: 2rem;
  }
  .nav-links {
    display: none;
  }
  .hero-title {
    font-size: 2.2rem;
  }
}

