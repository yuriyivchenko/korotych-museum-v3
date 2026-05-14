function home(){
  const app = document.getElementById('app');

  app.innerHTML = `
    <div class="home-page">

      <div class="hero">
        <h1>🏛️ Віртуальний музей</h1>
        <p>Інтерактивна експозиція, де кожна стіна і стійка-окрема історія</p>

        <button class="start-btn" data-route="walls">
          ▶ Розпочати екскурсію
        </button>
      </div>

      <div class="features">

        <div class="feature-card">
          <h3>🧱 Стіни</h3>
          <p>Переміщення між експозиціями як у грі</p>
        </div>

        <div class="feature-card">
          <h3>🗿 Експонати</h3>
          <p>Кожен об'єкт можна відкрити та дослідити</p>
        </div>

        <div class="feature-card">
          <h3>📦 Архів</h3>
          <p>Збережені матеріали та історія музею</p>
        </div>

        <div class="feature-card">
          <h3>💬 Відгуки</h3>
          <p>Думки відвідувачів у реальному часі</p>
        </div>

      </div>

      <div class="hint">
        💡 Порада: використовуй меню або натисни “Розпочати”
      </div>

    </div>
  `;
}

// 🔥 реєстрація маршруту

Router.register("home", home);