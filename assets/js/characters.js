/**
 * Rebecca's Mystery — Sistema de Personagens (Seção de Investigação)
 * Cards informativos das alunas com as ilustrações oficiais do projeto.
 */

const charactersData = [
  {
    id: "melissa",
    name: "Melissa",
    role: "Protagonista • Aluna da Saint Claire",
    badge: "Viajante Temporal",
    portrait: "assets/images/characters/melissa_oficial.png",
    shortDesc: "Retorna 3 semanas no tempo após testemunhar o colapso da turma. Seu diário cataloga pistas para romper o pacto de silêncio.",
    registry: "SC-1049-A"
  },
  {
    id: "rebecca",
    name: "Rebecca",
    role: "Figura Central • Enigma da Turma",
    badge: "Centro do Mistério",
    portrait: "assets/images/characters/rebecca_oficial.png",
    shortDesc: "Alvo de boatos anônimos e do isolamento gradual imposto pela turma. Seu diário e registros guardam a chave do mistério.",
    registry: "SC-1052-B"
  },
  {
    id: "clara",
    name: "Clara",
    role: "Representante • Círculo Social",
    badge: "Liderança de Turma",
    portrait: "assets/images/characters/clara_oficial.png",
    shortDesc: "Líder de classe que preza pela reputação da instituição a qualquer custo. Suas ações oscilam entre controle e omissão.",
    registry: "SC-1033-A"
  }
];

function initCharacters() {
  const container = document.getElementById("characters-grid");
  if (!container) return;

  container.innerHTML = "";

  charactersData.forEach((char) => {
    const card = document.createElement("article");
    card.className = "ref-char-horizontal-card reveal";

    card.innerHTML = `
      <div class="ref-char-thumb-wrap">
        <img src="${char.portrait}" alt="${char.name}" class="ref-char-thumb-img">
        <span class="ref-char-badge">${char.badge}</span>
      </div>
      <div class="ref-char-info">
        <div class="ref-char-header">
          <h4>${char.name}</h4>
          <span class="ref-char-reg">${char.registry}</span>
        </div>
        <span class="ref-char-role">${char.role}</span>
        <p class="ref-char-desc">${char.shortDesc}</p>
      </div>
    `;

    container.appendChild(card);
  });
}

document.addEventListener("DOMContentLoaded", initCharacters);
