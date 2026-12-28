// Altere estas constantes para trocar as credenciais de acesso.
const LOGIN_EMAIL = "mgsense@mgsense.com.br";
const LOGIN_PASSWORD = "mgsense12345678";

const loginForm = document.getElementById("login-form");
const loginPanel = document.getElementById("login-panel");
const generatorPanel = document.getElementById("generator-panel");
const loginError = document.getElementById("login-error");
const generatorForm = document.getElementById("generator-form");
const phoneInput = document.getElementById("phone-model");
const includeDpi = document.getElementById("include-dpi");
const generateButton = document.getElementById("generate-button");
const loadingState = document.getElementById("loading-state");
const loadingText = document.getElementById("loading-text");
const result = document.getElementById("result");

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const email = document.getElementById("email").value.trim().toLowerCase();
  const password = document.getElementById("password").value;

  if (email === LOGIN_EMAIL.trim().toLowerCase() && password === LOGIN_PASSWORD) {
    loginError.textContent = "";
    loginPanel.classList.add("hidden");
    generatorPanel.classList.remove("hidden");
    phoneInput.focus();
  } else {
    loginError.textContent = "E-mail ou senha incorretos";
  }
});

const profiles = [
  { pattern: /iphone.*(pro max|plus)/, values: [150, 76, 114, 42] },
  { pattern: /iphone ?(1[4-9])/, values: [157, 80, 116, 44] },
  { pattern: /iphone ?(1[23])/, values: [163, 82, 118, 45] },
  { pattern: /iphone/, values: [170, 85, 120, 46] },
  { pattern: /s2\d|poco ?f|ultra|edge/, values: [154, 78, 114, 43] },
  { pattern: /a5\d|poco ?x/, values: [161, 81, 116, 45] },
  { pattern: /a3\d|g8\d/, values: [167, 84, 118, 45] },
  { pattern: /a2\d|g5\d|note/, values: [174, 87, 120, 46] },
  { pattern: /a1\d|g[23]\d/, values: [182, 91, 122, 47] },
  { pattern: /a0\d|g0\d|redmi|moto ?e/, values: [192, 95, 125, 48] }
];

function getProfile(model) {
  const normalized = model.toLowerCase();
  const matched = profiles.find((profile) => profile.pattern.test(normalized));

  return {
    values: matched ? matched.values : [175, 88, 120, 47],
    recognized: Boolean(matched)
  };
}

function setText(id, value) {
  document.getElementById(id).textContent = value;
}

function showResult(model) {
  const { values, recognized } = getProfile(model);
  const [general, awm, look, fire] = values;

  setText("result-model", model);
  setText("general-value", general);
  setText("awm-value", awm);
  setText("look-value", look);
  setText("fire-value", `${fire}%`);
  setText("red-dot-value", general - 8);
  setText("scope2-value", general - 16);
  setText("scope4-value", general - 22);

  const warning = document.getElementById("profile-warning");
  warning.classList.toggle("hidden", recognized);

  const dpiInfo = document.getElementById("dpi-info");
  dpiInfo.classList.add("hidden");
  dpiInfo.textContent = "";

  if (includeDpi.checked) {
    dpiInfo.classList.remove("hidden");

    if (/iphone|ipad/i.test(model)) {
      dpiInfo.textContent = "DPI: não é possível alterar o DPI no iPhone ou iPad.";
    } else {
      const dpi = general >= 180 ? 480 : general >= 165 ? 450 : 420;
      dpiInfo.textContent = `DPI (menor largura): ${dpi}. Para alterar, acesse Opções do desenvolvedor > Menor largura. Anote o valor original antes de mudar. Essa configuração altera o tamanho de tudo na tela.`;
    }
  }

  result.classList.remove("hidden");
}

generatorForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const model = phoneInput.value.trim();
  if (!model) {
    phoneInput.focus();
    return;
  }

  result.classList.add("hidden");
  loadingState.classList.remove("hidden");
  generateButton.disabled = true;

  const stages = [
    "Lendo o modelo do celular",
    "Calculando a sensibilidade",
    "Ajustando o botão de tiro"
  ];

  let stageIndex = 0;
  loadingText.textContent = stages[stageIndex];

  const stageTimer = window.setInterval(() => {
    stageIndex += 1;
    if (stageIndex < stages.length) {
      loadingText.textContent = stages[stageIndex];
    }
  }, 900);

  window.setTimeout(() => {
    window.clearInterval(stageTimer);
    loadingState.classList.add("hidden");
    showResult(model);
    generateButton.disabled = false;
  }, 2700);
});

document.getElementById("reset-button").addEventListener("click", () => {
  result.classList.add("hidden");
  phoneInput.focus();
});
