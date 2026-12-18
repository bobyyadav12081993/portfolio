(() => {
  const PORTFOLIO_DATA = window.PORTFOLIO_DATA;

const $ = (sel, root = document) => root.querySelector(sel);

function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [key, val] of Object.entries(attrs)) {
    if (key === "class") node.className = val;
    else if (key === "text") node.textContent = val;
    else if (key.startsWith("data-")) node.setAttribute(key, val);
    else node.setAttribute(key, val);
  }
  for (const child of [].concat(children)) {
    if (child == null) continue;
    node.appendChild(typeof child === "string" ? document.createTextNode(child) : child);
  }
  return node;
}

function parseYearMonth(ym) {
  if (!ym || ym === "present") {
    const now = new Date();
    return { year: now.getFullYear(), month: now.getMonth() + 1 };
  }
  const [y, m] = ym.split("-").map(Number);
  return { year: y, month: m || 1 };
}

function monthsInclusive(startYm, endYm) {
  const s = parseYearMonth(startYm);
  const e = parseYearMonth(endYm);
  return Math.max(1, (e.year - s.year) * 12 + (e.month - s.month) + 1);
}

function formatDuration(totalMonths) {
  const yrs = Math.floor(totalMonths / 12);
  const mos = totalMonths % 12;
  const parts = [];
  if (yrs > 0) parts.push(`${yrs} ${yrs === 1 ? "yr" : "yrs"}`);
  if (mos > 0) parts.push(`${mos} ${mos === 1 ? "mo" : "mos"}`);
  return parts.join(" ") || "1 mo";
}

function formatMonthLabel(ym) {
  if (!ym || ym === "present") return "Present";
  const { year, month } = parseYearMonth(ym);
  const date = new Date(year, month - 1, 1);
  return date.toLocaleDateString("en-US", { month: "short", year: "numeric" });
}

function getTotalExperienceLabel() {
  return formatDuration(monthsInclusive(PORTFOLIO_DATA.profile.careerStart, "present"));
}

function getAssembledEmail() {
  const { emailUser, emailDomain } = PORTFOLIO_DATA.contact;
  return `${emailUser}@${emailDomain}`;
}

async function copyText(text) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return true;
  }
  return false;
}

function renderProfile() {
  const { profile, socials } = PORTFOLIO_DATA;
  const totalExp = getTotalExperienceLabel();

  document.title = `${profile.name} — ${profile.role}`;
  $("#brand-initials").textContent = profile.initials;
  $("#brand-name").textContent = profile.name;
  $("#brand-availability").textContent = profile.availability;

  $("#hero-role").textContent = profile.role;
  $("#hero-location").textContent = profile.location;
  $("#hero-tagline").textContent = profile.tagline;
  $("#hero-handle").textContent = profile.handle;
  $("#hero-exp-badge").textContent = `${totalExp} experience (auto-updated)`;

  const avatarFrame = $("#avatar-frame");
  if (profile.avatarUrl) {
    avatarFrame.replaceChildren(
      el("img", { src: profile.avatarUrl, alt: `${profile.name} portrait` })
    );
  } else {
    $("#avatar-monogram").textContent = profile.initials;
  }

  const resumeBtn = $("#resume-btn");
  if (profile.resumeUrl) {
    resumeBtn.href = profile.resumeUrl;
    resumeBtn.classList.remove("is-hidden");
  }

  const socialStrip = $("#social-strip");
  socialStrip.replaceChildren(
    ...socials.map((s) =>
      el(
        "a",
        {
          class: "social-chip",
          href: s.url,
          target: "_blank",
          rel: "noopener noreferrer",
          title: s.hint,
        },
        [el("strong", { text: s.label }), el("span", { class: "handle", text: s.handle })]
      )
    )
  );

  const metricsGrid = $("#metrics-grid");
  metricsGrid.replaceChildren(
    ...PORTFOLIO_DATA.metrics.map((m) =>
      el("div", { class: "metric-box" }, [
        el("p", { class: "metric-label", text: m.label }),
        el("p", {
          class: "metric-val",
          text: m.value === "AUTO_EXPERIENCE" ? totalExp : m.value,
        }),
        el("p", { class: "metric-xray xray-only", text: m.xray }),
      ])
    )
  );

  $("#footer-copy").textContent = `© ${new Date().getFullYear()} ${profile.name}. Built with zero-bloat web standards.`;
}

function renderStack() {
  const grid = $("#stack-grid");
  grid.replaceChildren(
    ...PORTFOLIO_DATA.stack.map((group) =>
      el(
        "article",
        {
          class: "stack-card",
          "data-xray-label": `LAYER: ${group.emphasis}`,
        },
        [
          el("div", { class: "stack-top" }, [
            el("h3", { text: group.layer }),
            el("span", { class: "stack-badge", text: group.emphasis }),
          ]),
          el("p", { class: "stack-summary", text: group.summary }),
          el(
            "div",
            { class: "tag-row" },
            group.items.map((item) => el("span", { class: "tag", text: item }))
          ),
          el("p", { class: "xray-note xray-only", text: `X-Ray: ${group.xrayNote}` }),
        ]
      )
    )
  );
}

function renderProjects() {
  const list = $("#projects-list");
  list.replaceChildren(
    ...PORTFOLIO_DATA.projects.map((proj) => {
      const hasLive = Boolean(proj.liveUrl);
      const card = el("article", {
        class: `project-card${proj.featured ? " featured" : ""}`,
        "data-xray-label": `PROJECT: ${proj.id}`,
      });

      const actions = [];
      if (hasLive) {
        actions.push(
          el("a", {
            class: "btn btn-primary",
            href: proj.liveUrl,
            target: "_blank",
            rel: "noopener noreferrer",
            text: "Live Demo ↗",
          })
        );
      }
      if (proj.githubUrl) {
        actions.push(
          el("a", {
            class: "btn btn-secondary",
            href: proj.githubUrl,
            target: "_blank",
            rel: "noopener noreferrer",
            text: proj.githubLabel || "GitHub Repo ↗",
          })
        );
      }
      if (Array.isArray(proj.extraLinks)) {
        proj.extraLinks.forEach((link) => {
          actions.push(
            el("a", {
              class: "btn btn-ghost",
              href: link.url,
              target: "_blank",
              rel: "noopener noreferrer",
              text: `${link.label} ↗`,
            })
          );
        });
      }

      const header = el("div", { class: "project-header" }, [
        el("div", {}, [
          el("span", {
            class: `status-pill${hasLive ? " live" : ""}`,
            text: hasLive ? "Live Deployed" : proj.status,
          }),
          el("h3", { class: "project-title", text: proj.title }),
          el("p", { class: "project-subtitle", text: proj.subtitle }),
        ]),
        el("div", { class: "project-actions" }, actions),
      ]);

      const tabNames = [
        { id: "overview", label: "Overview" },
        { id: "flow", label: "System Flow" },
      ];
      if (proj.codeSnippet) tabNames.push({ id: "code", label: "Code Contract" });

      const tabsBar = el("div", { class: "project-tabs", role: "tablist" });
      const panelsWrap = el("div");

      tabNames.forEach((tab, idx) => {
        const btn = el("button", {
          type: "button",
          class: `tab-btn${idx === 0 ? " active" : ""}`,
          role: "tab",
          text: tab.label,
        });
        const panel = el("div", {
          class: `tab-panel${idx === 0 ? " active" : ""}`,
        });

        if (tab.id === "overview") {
          panel.appendChild(el("p", { text: proj.description }));
          panel.appendChild(
            el(
              "ul",
              { class: "project-bullets" },
              proj.highlights.map((h) => el("li", { text: h }))
            )
          );
          panel.appendChild(
            el(
              "div",
              { class: "tag-row" },
              proj.stack.map((tech) => el("span", { class: "tag", text: tech }))
            )
          );
          if (proj.cloneCmd) {
            const copyBtn = el("button", {
              type: "button",
              class: "pill-btn",
              text: "Copy",
            });
            copyBtn.addEventListener("click", async () => {
              const ok = await copyText(proj.cloneCmd);
              copyBtn.textContent = ok ? "Copied!" : "Copy failed";
              setTimeout(() => (copyBtn.textContent = "Copy"), 1600);
            });
            panel.appendChild(
              el("div", { class: "clone-bar" }, [
                el("span", { text: proj.cloneCmd }),
                copyBtn,
              ])
            );
          }
        } else if (tab.id === "flow") {
          panel.appendChild(
            el(
              "div",
              { class: "arch-flow" },
              proj.architectureFlow.map((step, i) =>
                el("div", { class: "arch-node" }, [
                  el("strong", { text: `0${i + 1} / ${step.node}` }),
                  el("span", { text: step.detail }),
                ])
              )
            )
          );
        } else if (tab.id === "code") {
          panel.appendChild(el("pre", { class: "code-box" }, el("code", { text: proj.codeSnippet })));
        }

        btn.addEventListener("click", () => {
          tabsBar.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
          panelsWrap.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
          btn.classList.add("active");
          panel.classList.add("active");
        });

        tabsBar.appendChild(btn);
        panelsWrap.appendChild(panel);
      });

      card.append(header, tabsBar, panelsWrap);
      return card;
    })
  );
}

function renderExperience() {
  const totalExp = getTotalExperienceLabel();
  $("#exp-summary-pill").textContent = `Total: ${totalExp}`;

  const timeline = $("#experience-timeline");
  timeline.replaceChildren(
    ...PORTFOLIO_DATA.experience.map((item) => {
      const dur = formatDuration(monthsInclusive(item.start, item.end));
      const range = `${formatMonthLabel(item.start)} — ${formatMonthLabel(item.end)} (${dur})`;

      return el(
        "article",
        {
          class: "exp-card",
          "data-xray-label": item.xray.layer,
        },
        [
          el("div", { class: "exp-top" }, [
            el("div", {}, [
              el("h3", { class: "exp-role", text: item.role }),
              el("p", { class: "exp-company", text: `${item.company} • ${item.location}` }),
            ]),
            el("div", { class: "exp-dates", text: range }),
          ]),
          el(
            "ul",
            { class: "project-bullets" },
            item.highlights.map((h) => el("li", { text: h }))
          ),
          el(
            "div",
            { class: "tag-row" },
            item.stack.map((s) => el("span", { class: "tag", text: s }))
          ),
          el("p", { class: "xray-note xray-only", text: `X-Ray: ${item.xray.impact}` }),
        ]
      );
    })
  );

  const edu = PORTFOLIO_DATA.education;
  const eduCard = $("#education-card");
  if (edu && eduCard) {
    eduCard.replaceChildren(
      el("div", {}, [
        el("p", { class: "mono-label", text: "EDUCATION" }),
        el("h3", { text: edu.degree }),
        el("p", { text: edu.institution }),
      ]),
      el("div", { class: "exp-dates", text: `${edu.period} • ${edu.grade}` })
    );
  }
}

function renderContactSection() {
  $("#contact-note").textContent = PORTFOLIO_DATA.contact.preferredNote;

  const linksBox = $("#contact-social-links");
  linksBox.replaceChildren(
    ...PORTFOLIO_DATA.socials.map((s) =>
      el("a", {
        class: "btn btn-secondary",
        href: s.url,
        target: "_blank",
        rel: "noopener noreferrer",
        text: `${s.label} ↗`,
      })
    )
  );

  const copyBtn = $("#copy-email-btn");
  const hint = $("#copy-email-hint");
  copyBtn.addEventListener("click", async () => {
    const addr = getAssembledEmail();
    const ok = await copyText(addr);
    hint.textContent = ok ? `Copied: ${addr}` : addr;
    setTimeout(() => {
      hint.textContent = "Assembled on click (bot-safe)";
    }, 3200);
  });

  const form = $("#contact-form");
  const status = $("#form-status");
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = new FormData(form);

    // Honeypot check: silently ignore bots
    if (data.get("botcheck")) {
      form.reset();
      return;
    }

    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();

    if (!name || !email || !message) {
      status.textContent = "Please fill in your name, email, and message.";
      return;
    }

    const key = PORTFOLIO_DATA.contact.web3formsKey;
    if (!key) {
      const addr = getAssembledEmail();
      status.textContent = `Form key not configured yet — please use "Copy Protected Email" (${addr}) or LinkedIn DM.`;
      return;
    }

    const submitBtn = $("#contact-submit");
    submitBtn.disabled = true;
    status.textContent = "Sending securely...";

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: key,
          subject: `Portfolio Inquiry from ${name}`,
          name,
          email,
          message,
        }),
      });
      const json = await res.json();
      if (json.success) {
        status.textContent = "Message sent! Thanks for reaching out.";
        form.reset();
      } else {
        status.textContent = "Could not send right now — please copy email or use LinkedIn.";
      }
    } catch {
      status.textContent = "Network error — please use LinkedIn or copy email.";
    } finally {
      submitBtn.disabled = false;
    }
  });
}

function setupThemeAndXray() {
  const root = document.documentElement;
  const savedTheme = localStorage.getItem("portfolio-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    root.setAttribute("data-theme", savedTheme);
  }

  const toggleTheme = () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("portfolio-theme", next);
  };

  const toggleXray = () => {
    const next = root.getAttribute("data-xray") !== "true";
    root.setAttribute("data-xray", String(next));
    $("#xray-toggle").setAttribute("aria-pressed", String(next));
  };

  $("#theme-toggle").addEventListener("click", toggleTheme);
  $("#xray-toggle").addEventListener("click", toggleXray);

  return { toggleTheme, toggleXray };
}

function setupTerminal({ toggleTheme, toggleXray }) {
  const form = $("#terminal-form");
  const input = $("#terminal-input");
  const output = $("#terminal-output");

  const appendLine = (text, muted = false) => {
    const line = el("div", { class: `term-line${muted ? " muted" : ""}`, text });
    output.appendChild(line);
    output.scrollTop = output.scrollHeight;
  };

  const commands = {
    help: () => "Commands: whoami | stack | exp | projects | xray | theme | contact | clear",
    whoami: () => `${PORTFOLIO_DATA.profile.name} — ${PORTFOLIO_DATA.profile.role}`,
    stack: () => PORTFOLIO_DATA.stack.map((s) => `${s.layer}: ${s.items.slice(0, 4).join(", ")}`).join(" | "),
    exp: () => `Total experience (through today): ${getTotalExperienceLabel()}`,
    projects: () => PORTFOLIO_DATA.projects.map((p) => `${p.title} (${p.liveUrl ? "Live" : "GitHub Repo"})`).join(" | "),
    xray: () => {
      toggleXray();
      return `X-Ray Architecture Mode: ${document.documentElement.getAttribute("data-xray")}`;
    },
    theme: () => {
      toggleTheme();
      return `Theme switched to ${document.documentElement.getAttribute("data-theme")}`;
    },
    contact: () => {
      $("#contact").scrollIntoView({ behavior: "smooth" });
      return "Scrolled to zero-spam contact section.";
    },
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const raw = input.value.trim().toLowerCase();
    if (!raw) return;
    appendLine(`$ ${raw}`, true);
    input.value = "";

    if (raw === "clear") {
      output.replaceChildren();
      return;
    }

    const fn = commands[raw];
    appendLine(fn ? fn() : `Unknown command "${raw}". Type "help".`);
  });
}

function setupCommandPalette({ toggleTheme, toggleXray }) {
  const backdrop = $("#cmd-backdrop");
  const input = $("#cmd-input");
  const list = $("#cmd-list");

  const actions = [
    { label: "Jump to Stack", hint: "#stack", run: () => $("#stack").scrollIntoView({ behavior: "smooth" }) },
    { label: "Jump to Projects", hint: "#projects", run: () => $("#projects").scrollIntoView({ behavior: "smooth" }) },
    { label: "Jump to Experience", hint: "#experience", run: () => $("#experience").scrollIntoView({ behavior: "smooth" }) },
    { label: "Jump to Contact", hint: "#contact", run: () => $("#contact").scrollIntoView({ behavior: "smooth" }) },
    { label: "Toggle X-Ray Architecture Mode", hint: "UI ↔ System", run: toggleXray },
    { label: "Switch Dark / Light Theme", hint: "Appearance", run: toggleTheme },
    {
      label: "Copy Bot-Safe Email",
      hint: "Clipboard",
      run: () => $("#copy-email-btn").click(),
    },
    ...PORTFOLIO_DATA.socials.map((s) => ({
      label: `Open ${s.label}`,
      hint: s.handle,
      run: () => window.open(s.url, "_blank", "noopener,noreferrer"),
    })),
  ];

  const close = () => backdrop.classList.add("is-hidden");
  const open = () => {
    backdrop.classList.remove("is-hidden");
    input.value = "";
    renderList("");
    input.focus();
  };

  const renderList = (query) => {
    const q = query.trim().toLowerCase();
    const filtered = actions.filter(
      (a) => a.label.toLowerCase().includes(q) || a.hint.toLowerCase().includes(q)
    );
    list.replaceChildren(
      ...filtered.map((item) => {
        const btn = el("button", { type: "button", class: "cmd-item" }, [
          el("span", { text: item.label }),
          el("span", { class: "cmd-hint", text: item.hint }),
        ]);
        btn.addEventListener("click", () => {
          close();
          item.run();
        });
        return el("li", {}, btn);
      })
    );
  };

  $("#cmd-open-btn").addEventListener("click", open);
  $("#cmd-close-btn").addEventListener("click", close);
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) close();
  });
  input.addEventListener("input", (e) => renderList(e.target.value));

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (backdrop.classList.contains("is-hidden")) open();
      else close();
    } else if (e.key === "Escape" && !backdrop.classList.contains("is-hidden")) {
      close();
    }
  });
}

function init() {
  renderProfile();
  renderStack();
  renderProjects();
  renderExperience();
  renderContactSection();
  const controls = setupThemeAndXray();
  setupTerminal(controls);
  setupCommandPalette(controls);
}

  init();
})();
