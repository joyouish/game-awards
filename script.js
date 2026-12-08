(() => {
  "use strict";

  const config = window.GAME_AWARDS_CONFIG || {};
  const track = document.getElementById("event-track");
  const musicButton = document.getElementById("music-toggle");
  const musicIcon = musicButton.querySelector(".music-toggle-icon");
  const musicStatus = document.getElementById("music-status");
track.autoplay = true;
  track.play().then(() => {
    musicButton.setAttribute("aria-pressed", "true");
    musicButton.setAttribute("aria-label", "Pausar Run Away With Me");
    musicIcon.textContent = "Ⅱ";
    musicStatus.textContent = "TOCANDO EM LOOP";
  }).catch(() => {
    musicStatus.textContent = "TOQUE PARA INICIAR · LOOP";
  });
  musicButton.addEventListener("click", async () => {
    if (track.paused) {
      try {
        await track.play();
        musicButton.setAttribute("aria-pressed", "true");
        musicButton.setAttribute("aria-label", "Pausar Run Away With Me");
        musicIcon.textContent = "Ⅱ";
        musicStatus.textContent = "TOCANDO EM LOOP";
      } catch {
        musicStatus.textContent = "NÃO FOI POSSÍVEL TOCAR";
      }
    } else {
      track.pause();
      musicButton.setAttribute("aria-pressed", "false");
      musicButton.setAttribute("aria-label", "Tocar Run Away With Me");
      musicIcon.textContent = "▶";
      musicStatus.textContent = "PAUSADO · LOOP";
    }
  });
  const tashaArt = document.querySelector("[data-tasha-art]");
  if (tashaArt) {
    fetch(tashaArt.dataset.source)
      .then((response) => response.ok ? response.text() : Promise.reject(new Error("Image asset unavailable")))
      .then((encoded) => { tashaArt.src = "data:image/jpeg;base64," + encoded.trim(); })
      .catch(() => {});
  }
  const scoring = config.scoring || { category: 1, extra: 2, extraLimit: 3 };
  const categories = Array.isArray(config.categories) ? config.categories : [];
  const extraBets = Array.isArray(config.extraBets) ? config.extraBets : [];
  const endpointUrl = (config.submission && config.submission.endpointUrl || "").trim();
  const sections = Array.from(document.querySelectorAll("[data-step-section]"));
  const form = document.getElementById("prediction-form");
  const intro = document.getElementById("intro");
  const startButton = document.getElementById("start-button");
  const nextButton = document.getElementById("next-button");
  const backButton = document.getElementById("back-button");
  const submitButton = document.getElementById("submit-button");
  const actions = document.getElementById("form-actions");
  const nickname = document.getElementById("nickname");
  const categoriesRoot = document.getElementById("categories");
  const extrasRoot = document.getElementById("extras");
  const currentStepNames = ["identity", "picks", "review"];
  const headings = { identity: "Identificação", picks: "Suas previsões", review: "Revisão", success: "Confirmação" };
  let currentStep = "identity";
  let submitting = false;

  document.getElementById("edition-label").textContent = config.editionLabel || "EDIÇÃO";
  document.getElementById("category-points").textContent = String(scoring.category);
  document.getElementById("extra-points").textContent = String(scoring.extra);
  document.getElementById("extra-points-copy").textContent = String(scoring.extra);
  document.getElementById("extra-limit").textContent = String(scoring.extraLimit);
  document.getElementById("extra-counter").textContent = "0/" + scoring.extraLimit;

  function createText(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    element.textContent = text;
    return element;
  }

  function renderCategories() {
    categoriesRoot.replaceChildren();
    categories.forEach((category, index) => {
      const fieldset = document.createElement("fieldset");
      fieldset.className = "category-card";
      const legend = document.createElement("legend");
      legend.innerHTML = '<span class="category-number">0' + (index + 1) + '</span><span>' + escapeHtml(category.name) + '</span><span class="point-tag">+' + scoring.category + ' PONTO</span>';
      fieldset.appendChild(legend);
      const options = document.createElement("div");
      options.className = "option-grid";
      (category.nominees || []).forEach((nominee, nomineeIndex) => {
        const nomineeName = typeof nominee === "string" ? nominee : nominee.name;
        const label = document.createElement("label");
        label.className = "pick-option" + (nominee.image ? " has-art" : "");
        const input = document.createElement("input");
        input.type = "radio";
        input.name = "category-" + category.id;
        input.value = nomineeName;
        input.required = true;
        input.id = "pick-" + category.id + "-" + nomineeIndex;
        label.htmlFor = input.id;
        if (nominee.image) {
          const image = document.createElement("img");
          image.className = "nominee-art";
          image.src = nominee.image;
          image.alt = "";
          image.loading = "lazy";
          image.decoding = "async";
          label.appendChild(image);
        }
        const copy = document.createElement("span");
        copy.className = "nominee-copy";
        copy.appendChild(input);
        copy.appendChild(createText("span", "nominee-name", nomineeName));
        label.appendChild(copy);
        options.appendChild(label);
      });
      fieldset.appendChild(options);
      categoriesRoot.appendChild(fieldset);
    });
  }

  function renderExtras() {
    extrasRoot.replaceChildren();
    extraBets.forEach((item, index) => {
      const label = document.createElement("label");
      label.className = "extra-option";
      const input = document.createElement("input");
      input.type = "checkbox";
      input.name = "extra-bets";
      input.value = item;
      input.id = "extra-" + index;
      label.htmlFor = input.id;
      label.appendChild(input);
      label.appendChild(createText("span", "extra-label", item));
      label.appendChild(createText("span", "extra-points", "+" + scoring.extra));
      extrasRoot.appendChild(label);
    });
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[character]);
  }

  function selectedExtras() {
    return Array.from(extrasRoot.querySelectorAll('input[type="checkbox"]:checked'));
  }

  function setStep(name) {
    currentStep = name;
    sections.forEach((section) => { section.hidden = section.dataset.stepSection !== name; });
    document.getElementById("step-heading").textContent = headings[name];
    const isSuccess = name === "success";
    const index = currentStepNames.indexOf(name);
    document.getElementById("step-count").textContent = isSuccess ? "✓" : "0" + (index + 1) + " / 03";
    document.querySelectorAll("[data-progress]").forEach((item) => {
      const itemIndex = currentStepNames.indexOf(item.dataset.progress);
      item.classList.toggle("is-current", itemIndex === index);
      item.classList.toggle("is-complete", !isSuccess && itemIndex < index);
    });
    backButton.hidden = isSuccess || name === "identity";
    nextButton.hidden = isSuccess || name === "review";
    submitButton.hidden = isSuccess || name !== "review";
    actions.hidden = isSuccess;
    if (name === "review") renderReview();
    const focusTarget = sections.find((section) => section.dataset.stepSection === name);
    if (focusTarget) {
      const heading = focusTarget.querySelector("h3");
      if (heading) heading.setAttribute("tabindex", "-1"), heading.focus();
    }
  }

  function showError(message) {
    const targetId = currentStep === "picks" ? "picks-error" : "submit-error";
    const error = document.getElementById(targetId);
    error.textContent = message;
    error.hidden = !message;
  }

  function renderReview() {
    document.getElementById("review-nickname").textContent = nickname.value.trim();
    const reviewCategories = document.getElementById("review-categories");
    reviewCategories.replaceChildren();
    categories.forEach((category) => {
      const choice = form.querySelector('input[name="category-' + category.id + '"]:checked');
      const row = document.createElement("div");
      row.className = "review-row";
      row.appendChild(createText("span", "review-category", category.name));
      row.appendChild(createText("strong", "review-choice", choice ? choice.value : "Sem escolha"));
      reviewCategories.appendChild(row);
    });
    const selected = selectedExtras().map((input) => input.value);
    document.getElementById("review-extra-count").textContent = selected.length + "/" + scoring.extraLimit;
    const list = document.getElementById("review-extras");
    list.replaceChildren();
    if (selected.length) selected.forEach((item) => list.appendChild(createText("li", "", item)));
    else list.appendChild(createText("li", "muted", "Nenhuma aposta extra selecionada."));

    const notice = document.getElementById("integration-notice");
    if (!endpointUrl) {
      notice.className = "integration-notice is-pending";
      notice.textContent = "Envio ainda não configurado. Este protótipo não enviará nem salvará suas respostas.";
      submitButton.disabled = true;
      submitButton.setAttribute("aria-describedby", "integration-notice");
    } else {
      notice.className = "integration-notice";
      notice.textContent = "Ao enviar, suas escolhas serão encaminhadas ao sistema configurado.";
      submitButton.disabled = false;
      submitButton.removeAttribute("aria-describedby");
    }
  }

  function validatePicks() {
    const missing = categories.find((category) => !form.querySelector('input[name="category-' + category.id + '"]:checked'));
    if (missing) {
      const matching = Array.from(categoriesRoot.querySelectorAll(".category-card")).find((card) => card.textContent.includes(missing.name));
      if (matching) matching.scrollIntoView({ behavior: "smooth", block: "center" });
      showError("Escolha uma opção em cada categoria antes de continuar.");
      return false;
    }
    if (selectedExtras().length > scoring.extraLimit) {
      showError("Você pode marcar no máximo " + scoring.extraLimit + " apostas extras.");
      return false;
    }
    showError("");
    return true;
  }

  startButton.addEventListener("click", () => {
    intro.hidden = true;
    form.hidden = false;
    setStep("identity");
    nickname.focus();
  });

  nextButton.addEventListener("click", () => {
    if (currentStep === "identity") {
      if (!nickname.value.trim()) {
        nickname.setCustomValidity("Informe seu nickname do Discord.");
        nickname.reportValidity();
        nickname.setCustomValidity("");
        nickname.focus();
        return;
      }
      setStep("picks");
    } else if (currentStep === "picks" && validatePicks()) {
      setStep("review");
    }
  });

  backButton.addEventListener("click", () => {
    const index = currentStepNames.indexOf(currentStep);
    if (index > 0) setStep(currentStepNames[index - 1]);
  });

  extrasRoot.addEventListener("change", (event) => {
    const checkboxes = Array.from(extrasRoot.querySelectorAll('input[type="checkbox"]'));
    const chosen = selectedExtras();
    const atLimit = chosen.length >= scoring.extraLimit;
    checkboxes.forEach((checkbox) => {
      checkbox.disabled = atLimit && !checkbox.checked;
      checkbox.closest(".extra-option").classList.toggle("is-disabled", checkbox.disabled);
    });
    document.getElementById("extra-counter").textContent = chosen.length + "/" + scoring.extraLimit;
    const feedback = document.getElementById("extras-feedback");
    feedback.textContent = chosen.length >= scoring.extraLimit ? "Limite atingido. Desmarque uma opção para escolher outra." : "";
  });

  submitButton.addEventListener("click", async () => {
    if (!endpointUrl || submitting || !validatePicks()) return;
    submitting = true;
    submitButton.disabled = true;
    submitButton.textContent = "Enviando…";
    showError("");
    const predictions = {};
    const predictionNames = {};
    categories.forEach((category) => {
      const choice = form.querySelector('input[name="category-' + category.id + '"]:checked');
      predictions[category.id] = choice ? choice.value : "";
      predictionNames[category.id] = category.name;
    });
    const payload = {
      edition: config.editionLabel || "",
      nickname: nickname.value.trim(),
      predictions,
      predictionNames,
      extraBets: selectedExtras().map((input) => input.value),
      submittedAt: new Date().toISOString()
    };
    try {
      const response = await fetch(endpointUrl, {
        method: "POST",
        mode: "cors",
        credentials: "omit",
        headers: { "Content-Type": "text/plain;charset=UTF-8" },
        body: JSON.stringify(payload)
      });
      const result = await response.json();
      const successField = (config.submission && config.submission.successField) || "ok";
      if (!response.ok || result[successField] !== true) throw new Error("O sistema não confirmou o registro.");
      setStep("success");
    } catch (error) {
      showError("Não foi possível confirmar o envio. Suas escolhas continuam nesta tela; tente novamente quando a conexão estiver disponível.");
      submitButton.disabled = false;
      submitButton.textContent = "Tentar novamente";
    } finally {
      submitting = false;
    }
  });

  form.addEventListener("submit", (event) => event.preventDefault());
  renderCategories();
  renderExtras();
})();
