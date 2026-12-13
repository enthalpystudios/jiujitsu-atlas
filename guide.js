(function () {
  const DATA = window.ATLAS_DATA || { grades: [], categories: [], techniques: [], glossary: [] };
  const GUIDE = window.ATLAS_GUIDE || { chapters: [] };
  const I18N = window.ATLAS_I18N || { es: {}, en: {} };
  const LANGS = ["es", "en"];
  const STORE = {
    lang: "jj_atlas_lang",
    theme: "jj_atlas_theme",
    read: "jj_atlas_guide_v1"
  };

  function readRaw(key) {
    try {
      return localStorage.getItem(key);
    } catch (_) {
      return null;
    }
  }

  function writeRaw(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (_) {
      /* private mode: the page still reads */
    }
  }

  function readJSON(key, fallback) {
    const raw = readRaw(key);
    if (!raw) return fallback;
    try {
      return JSON.parse(raw);
    } catch (_) {
      return fallback;
    }
  }

  function queryParam(name) {
    try {
      return new URLSearchParams(window.location.search).get(name);
    } catch (_) {
      return null;
    }
  }

  function initialLang() {
    const fromUrl = queryParam("lang");
    if (LANGS.includes(fromUrl)) return fromUrl;
    const stored = readRaw(STORE.lang);
    if (LANGS.includes(stored)) return stored;
    return "es";
  }

  let lang = initialLang();
  let read = readJSON(STORE.read, {});
  let currentChapter = "start";

  function t(key, vars) {
    const table = I18N[lang] || I18N.es || {};
    let value = table[key] || (I18N.en && I18N.en[key]) || key;
    if (vars) {
      Object.keys(vars).forEach((name) => {
        value = value.replace(new RegExp("\\{" + name + "\\}", "g"), vars[name]);
      });
    }
    return value;
  }

  function pick(value) {
    if (!value) return "";
    if (typeof value === "string") return value;
    return value[lang] || value.es || value.en || "";
  }

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function slug(value) {
    return String(value || "")
      .split("/")[0]
      .trim()
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }

  const termBySlug = {};
  (DATA.glossary || []).forEach((term) => {
    termBySlug[slug(term.term)] = term;
  });
  const techById = {};
  (DATA.techniques || []).forEach((tech) => {
    techById[tech.id] = tech;
  });
  const categoryById = {};
  (DATA.categories || []).forEach((category) => {
    categoryById[category.id] = category;
  });
  const gradeById = {};
  (DATA.grades || []).forEach((grade) => {
    gradeById[grade.id] = grade;
  });

  function gradeLabel(grade) {
    const key = "grade." + grade.id;
    return t(key) === key ? grade.label + " · " + grade.belt : t(key);
  }

  function gradeStripeHTML(grade) {
    const n = Number(grade.stripes || 0);
    return n
      ? '<span class="guide-stripes" aria-hidden="true">' +
          Array.from({ length: n }, () => "<i></i>").join("") +
          "</span>"
      : "";
  }

  function appHref(hash, grade) {
    return (
      "./?lang=" + lang +
      "&from=guide&back=" + encodeURIComponent(currentChapter) +
      (grade ? "&grade=" + encodeURIComponent(grade) : "") +
      "#" + hash
    );
  }

  function termCard(term) {
    if (!term) return "";
    const key = slug(term.term);
    const meaning = lang === "en" ? term.meaning : term.meaning_es || term.meaning;
    const note = lang === "en" ? term.note : term.note_es || term.note;
    return (
      '<article class="guide-term">' +
      '<div class="guide-term-head"><h3>' +
      esc(term.term) +
      '</h3><span class="guide-reading">' +
      esc(term.reading || "") +
      "</span></div>" +
      "<p>" +
      esc(meaning || "") +
      "</p>" +
      (note ? '<p class="guide-term-note">' + esc(note) + "</p>" : "") +
      '<a class="guide-mini-link" href="' +
      esc(appHref("word/" + key)) +
      '">' +
      esc(t("guide.openWord")) +
      " →</a>" +
      "</article>"
    );
  }

  function techniqueRow(tech) {
    if (!tech) return "";
    const category = categoryById[tech.category] || {};
    const translation = lang === "en" ? tech.translation : tech.translation_es || tech.translation;
    const key = slug(tech.japanese);
    return (
      '<li class="guide-tech" style="--cat-color:' +
      esc(category.color || "#999") +
      '">' +
      '<a href="' +
      esc(appHref("card/" + tech.id)) +
      '"><b>' +
      esc(tech.japanese) +
      "</b><span>" +
      esc(translation || "") +
      "</span></a>" +
      "</li>"
    );
  }

  function techNameLink(tech) {
    return (
      '<a href="' +
      esc(appHref("card/" + tech.id)) +
      '">' +
      esc(tech.japanese) +
      "</a>"
    );
  }

  function gradeCard(grade) {
    const pool = (DATA.techniques || [])
      .filter((tech) => tech.grade_id === grade.id)
      .sort((a, b) => (a.order || 0) - (b.order || 0));
    const categories = (DATA.categories || [])
      .map((category) => ({
        category: category,
        items: pool.filter((tech) => tech.category === category.id)
      }))
      .filter((group) => group.items.length);
    const description = t("kyu." + grade.id);
    const requirementList = (grade.requirements || [])
      .map((requirement) => {
        const items = (requirement.items || [])
          .map((item) => (typeof item === "string" ? item : pick(item) || item.es || item.en || ""))
          .filter(Boolean);
        const links = (requirement.techIds || [])
          .map((id) => techById[id])
          .filter(Boolean)
          .map(techNameLink)
          .join(" · ");
        const choice = requirement.choice === "one-of" ? " — " + esc(t("dan.choice")) : "";
        const minutes = requirement.minutes ? " — " + esc(t("dan.twentyMinutes", { n: requirement.minutes })) : "";
        return (
          "<li><b>" +
          esc((lang === "es" && requirement.label_es) || requirement.label || requirement.id) +
          "</b>" +
          (items.length ? ": " + esc(items.join(" · ")) : "") +
          choice +
          minutes +
          (links ? '<span class="guide-req-links">' + links + "</span>" : "") +
          "</li>"
        );
      })
      .join("");
    const forms = pool.filter((tech) => tech.kind === "form");
    const formList = forms
      .map((form) => {
        const steps = (form.sequence || []).length;
        return (
          "<li><b>" +
          techNameLink(form) +
          "</b> · " +
          esc(t("dan.stepsCount", { n: steps })) +
          (form.examChoiceGroup ? " · " + esc(t("dan.oneOfTwo")) : "") +
          "</li>"
        );
      })
      .join("");
    return (
      '<section class="guide-grade" style="--belt-color:' +
      esc(grade.color) +
      '">' +
      '<div class="guide-grade-head"><span class="guide-dot"></span><h3>' +
      esc(gradeLabel(grade)) +
      "</h3>" +
      gradeStripeHTML(grade) +
      '<span class="guide-grade-count">' +
      pool.length +
      "</span></div>" +
      (GUIDE.gradeNotes && GUIDE.gradeNotes[grade.id]
        ? '<p class="guide-grade-note">' + esc(pick(GUIDE.gradeNotes[grade.id])) + "</p>"
        : description !== "kyu." + grade.id
          ? "<p>" + esc(description) + "</p>"
          : "") +
      (requirementList
        ? '<div class="guide-req"><p class="guide-req-title">' +
          esc(t("dan.requirements")) +
          "</p><ul>" +
          requirementList +
          "</ul></div>"
        : "") +
      (formList
        ? '<div class="guide-req"><p class="guide-req-title">' +
          esc(t("guide.formSequence")) +
          "</p><ul>" +
          formList +
          "</ul></div>"
        : "") +
      categories
        .map(
          (group) =>
            '<p class="guide-cat-label" style="--cat-color:' +
            esc(group.category.color) +
            '">' +
            esc(group.category.name) +
            " <b>" +
            group.items.length +
            "</b></p><ul class=\"guide-tech-list\">" +
            group.items.map(techniqueRow).join("") +
            "</ul>"
        )
        .join("") +
      '<div class="guide-grade-foot"><a class="guide-mini-link" href="' +
      esc(appHref("browse", grade.id)) +
      '">' +
      esc(t("guide.studyGrade")) +
      " →</a><span>" +
      esc(t("guide.techniqueCount", { n: pool.length })) +
      "</span></div>" +
      "</section>"
    );
  }

  function beltLabel(belt) {
    if (lang === "en") return belt;
    const map = {
      Yellow: "Amarillo",
      Orange: "Naranja",
      Green: "Verde",
      Blue: "Azul",
      Brown: "Marrón",
      Black: "Negro",
      "Red and white": "Rojo y blanco"
    };
    return map[belt] || belt;
  }

  function ladderTable() {
    const grades = (DATA.grades || []).slice().sort((a, b) => (a.order || 0) - (b.order || 0));
    let total = 0;
    const rows = grades
      .map((grade) => {
        const count = (DATA.techniques || []).filter((tech) => tech.grade_id === grade.id).length;
        total += count;
        return (
          "<tr><td>" +
          esc(gradeLabel(grade)) +
          "</td><td>" +
          esc(grade.kind === "dan" ? grade.stripes + " · " + beltLabel(grade.belt) : beltLabel(grade.belt)) +
          "</td><td>" +
          count +
          "</td><td>" +
          total +
          "</td></tr>"
        );
      })
      .join("");
    return (
      '<table class="guide-ladder"><thead><tr><th>' +
      esc(lang === "en" ? "Grade" : "Grado") +
      "</th><th>" +
      esc(lang === "en" ? "Belt" : "Cinturón") +
      "</th><th>" +
      esc(lang === "en" ? "New" : "Nuevas") +
      "</th><th>" +
      esc(lang === "en" ? "Total" : "Total") +
      "</th></tr></thead><tbody>" +
      rows +
      "</tbody></table>"
    );
  }

  function renderBlocks(blocks) {
    return (blocks || [])
      .map((block) => {
        if (block.type === "p") return "<p>" + esc(pick(block.text)) + "</p>";
        if (block.type === "h") return "<h2>" + esc(pick(block.text)) + "</h2>";
        if (block.type === "list")
          return (
            "<ul>" +
            (block.items || [])
              .map((item) => "<li>" + esc(pick(item)) + "</li>")
              .join("") +
            "</ul>"
          );
        if (block.type === "note")
          return (
            '<aside class="guide-note ' +
            esc(block.tone || "") +
            '">' +
            esc(pick(block.text)) +
            "</aside>"
          );
        if (block.type === "terms")
          return (
            '<div class="guide-terms">' +
            (block.ids || []).map((id) => termCard(termBySlug[id])).join("") +
            "</div>"
          );
        if (block.type === "techniques")
          return (
            '<ul class="guide-tech-list guide-tech-list-wide">' +
            (block.ids || []).map((id) => techniqueRow(techById[id])).join("") +
            "</ul>"
          );
        if (block.type === "grades")
          return (DATA.grades || [])
            .filter((grade) => !block.kind || (grade.kind || "kyu") === block.kind)
            .sort((a, b) => (a.order || 0) - (b.order || 0))
            .map(gradeCard)
            .join("");
        if (block.type === "ladder") return ladderTable();
        if (block.type === "cta") {
          const href = String(block.href || "./");
          const target = href.charAt(0) === "#" ? appHref(href.slice(1)) : href;
          return (
            '<a class="guide-cta" href="' +
            esc(target) +
            '">' +
            esc(pick(block.label)) +
            " →</a>"
          );
        }
        return "";
      })
      .join("");
  }

  function chapterIndex(id) {
    return GUIDE.chapters.findIndex((chapter) => chapter.id === id);
  }

  function renderTOC(activeId) {
    const host = document.getElementById("guide-toc");
    const title = document.getElementById("guide-toc-title");
    if (title) title.textContent = t("guide.contents");
    if (!host) return;
    host.innerHTML = GUIDE.chapters
      .map((chapter, index) => {
        const isRead = read[chapter.id];
        return (
          '<a class="guide-toc-link' +
          (chapter.id === activeId ? " is-active" : "") +
          (isRead ? " is-read" : "") +
          '" href="#' +
          esc(chapter.id) +
          '"><span class="guide-toc-num">' +
          (index + 1) +
          '</span><span class="guide-toc-title">' +
          esc(pick(chapter.title)) +
          '</span><span class="guide-toc-min">' +
          esc(t("guide.minutes", { n: chapter.minutes || 1 })) +
          "</span></a>"
        );
      })
      .join("");
  }

  function renderChapter(id) {
    const chapter = GUIDE.chapters.find((item) => item.id === id) || GUIDE.chapters[0];
    if (!chapter) return;
    currentChapter = chapter.id;
    const host = document.getElementById("guide-reader");
    if (!host) return;
    const index = chapterIndex(chapter.id);
    const prev = GUIDE.chapters[index - 1];
    const next = GUIDE.chapters[index + 1];
    const isRead = Boolean(read[chapter.id]);
    host.innerHTML =
      '<p class="guide-eyebrow">' +
      esc(t("guide.title")) +
      " · " +
      esc(t("guide.minutes", { n: chapter.minutes || 1 })) +
      "</p>" +
      "<h1>" +
      esc(pick(chapter.title)) +
      "</h1>" +
      renderBlocks(chapter.blocks) +
      '<div class="guide-actions">' +
      (prev
        ? '<a class="guide-nav" href="#' + esc(prev.id) + '">← ' + esc(t("guide.prev")) + "</a>"
        : "<span></span>") +
      '<button type="button" class="guide-read-btn' +
      (isRead ? " is-read" : "") +
      '" data-guide-read="' +
      esc(chapter.id) +
      '">' +
      esc(isRead ? "✓ " + t("guide.marked") : t("guide.markRead")) +
      "</button>" +
      (next
        ? '<a class="guide-nav" href="#' + esc(next.id) + '">' + esc(t("guide.next")) + " →</a>"
        : "<span></span>") +
      "</div>";
    renderTOC(chapter.id);
    document.title =
      pick(chapter.title) + " · " + (lang === "en" ? "Jiu-Jitsu Name Atlas" : "Atlas de Nombres de Jiu-Jitsu");
    const readButton = host.querySelector("[data-guide-read]");
    if (readButton) {
      readButton.addEventListener("click", () => {
        read[chapter.id] = true;
        writeRaw(STORE.read, JSON.stringify(read));
        renderChapter(chapter.id);
      });
    }
    window.scrollTo(0, 0);
  }

  function syncChrome() {
    const print = document.getElementById("guide-print");
    if (print) {
      print.title = t("guide.print");
      print.setAttribute("aria-label", t("guide.print"));
    }
    const brand = document.querySelector(".guide-mark span");
    if (brand) brand.textContent = lang === "en" ? "Jiu-Jitsu Name Atlas" : "Atlas de Nombres de Jiu-Jitsu";
    const langGroup = document.querySelector(".guide-lang-group");
    if (langGroup) langGroup.setAttribute("aria-label", lang === "en" ? "Language" : "Idioma");
    const toc = document.querySelector(".guide-toc");
    if (toc) toc.setAttribute("aria-label", lang === "en" ? "Contents" : "Contenido");
    const back = document.getElementById("guide-back");
    if (back) back.textContent = "← Atlas";
    const foot = document.getElementById("guide-foot-back");
    if (foot) foot.textContent = "← " + t("guide.back");
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", t("guide.lede"));
  }

  function setLang(next) {
    if (!LANGS.includes(next)) return;
    lang = next;
    writeRaw(STORE.lang, lang);
    document.documentElement.lang = lang;
    syncChrome();
    const back = document.getElementById("guide-back");
    const foot = document.getElementById("guide-foot-back");
    if (back) back.textContent = "← " + (lang === "en" ? "Atlas" : "Atlas");
    if (foot) foot.textContent = "← " + (lang === "en" ? "Jiu-Jitsu Name Atlas" : "Atlas de Nombres de Jiu-Jitsu");
    document.querySelectorAll("[data-guide-lang]").forEach((button) => {
      const active = button.getAttribute("data-guide-lang") === lang;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    const current = (window.location.hash || "#start").slice(1);
    renderChapter(current);
  }

  function initTheme() {
    const stored = readRaw(STORE.theme);
    let theme = stored;
    if (theme !== "light" && theme !== "dark") {
      theme =
        window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light";
    }
    document.documentElement.setAttribute("data-theme", theme);
  }

  function route() {
    const id = (window.location.hash || "#start").slice(1);
    renderChapter(id);
  }

  document.addEventListener("click", (event) => {
    const langButton = event.target.closest("[data-guide-lang]");
    if (langButton) {
      setLang(langButton.getAttribute("data-guide-lang"));
      return;
    }
    if (event.target.closest("#guide-print")) {
      window.print();
    }
  });

  window.addEventListener("hashchange", route);
  window.addEventListener("beforeprint", () => {
    document.body.classList.add("is-printing");
  });
  window.addEventListener("afterprint", () => {
    document.body.classList.remove("is-printing");
  });

  initTheme();
  document.documentElement.lang = lang;
  syncChrome();
  document.querySelectorAll("[data-guide-lang]").forEach((button) => {
    const active = button.getAttribute("data-guide-lang") === lang;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  route();
})();
