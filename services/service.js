/* ==================================================
   RESEARCH & TESTING APPLICATIONS
================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const section = document.querySelector(".service-applications-section");

  if (!section) return;

  const imageBase = "https://labskin.co.uk/wp-content/uploads/2024/";

  /* ==================================================
     APPLICATION DATA
  ================================================== */

  const applications = [
    {
      title: "Cosmetics",
      image: `${imageBase}04/skin-test.png`,
      description:
        "Evaluate skincare formulations and cosmetic ingredients to generate scientific evidence supporting product claims.",
    },
    {
      title: "Skin Irritation",
      image: `${imageBase}04/Skin-irritation.png`,
      description:
        "Assess the irritation potential of products, ingredients and formulations using human-relevant testing models.",
    },
    {
      title: "Anti-Ageing",
      image: `${imageBase}04/anti-aging.png`,
      description:
        "Investigate protection against dehydration and environmental factors, alongside effects on procollagen production.",
    },
    {
      title: "Tampon Testing",
      image: `${imageBase}06/Tampon.png`,
      description:
        "Assess the effects of tampons on vaginal microflora, toxigenic <em>Staphylococcus aureus</em> and Toxic Shock Syndrome Toxin-1 (TSST-1) levels.",
    },
    {
      title: "Microflora Protection",
      image: `${imageBase}04/microflora.png`,
      description:
        "Investigate the impact of product formulations and ingredients on the skin's natural microflora and microbial balance.",
    },
    {
      title: "Antimicrobial",
      image: `${imageBase}04/anit-microbial.png`,
      description:
        "Evaluate antimicrobial activity against microorganisms including <em>Cutibacterium acnes</em>, <em>Trichophyton rubrum</em> and <em>Staphylococcus aureus</em>.",
    },
    {
      title: "Antifungal & Dandruff",
      image: `${imageBase}04/dandruff.png`,
      description:
        "Assess the immediate and residual efficacy of formulations targeting skin fungi and dandruff.",
    },
    {
      title: "Skin Barrier",
      image: `${imageBase}04/skin-barrier.png`,
      description:
        "Investigate the effects of cosmetic and cleansing products on the skin's natural protective barrier.",
    },
    {
      title: "Prebiotics & Probiotics",
      image: `${imageBase}04/pre-biotics.png`,
      description:
        "Evaluate the efficacy of prebiotic and probiotic ingredients, both independently and within finished formulations.",
    },
    {
      title: "Immune Response",
      image: `${imageBase}04/immune-response.png`,
      description:
        "Explore how cosmetic and cleansing products influence the skin's natural protective and immune responses.",
    },
    {
      title: "Drug Delivery",
      image: `${imageBase}04/drug-delivery.png`,
      description:
        "Investigate topical and transdermal drug delivery and the penetration of compounds through the skin's natural barrier.",
    },
    {
      title: "Wound Healing",
      image: `${imageBase}04/wound.png`,
      description:
        "Evaluate wound care products, therapeutic treatments and dressings using models of infected incision wounds.",
    },
  ];

  /* ==================================================
     DOM ELEMENTS
  ================================================== */

  const tabsContainer = section.querySelector(".service-applications-tabs");

  const select = section.querySelector("#service-application-select");

  const panel = section.querySelector("#service-application-panel");

  const image = section.querySelector("#service-application-image");

  const title = section.querySelector("#service-application-title");

  const description = section.querySelector("#service-application-description");

  let activeIndex = 0;

  /* ==================================================
     GENERATE TABS & MOBILE OPTIONS
  ================================================== */

  applications.forEach((application, index) => {
    const tab = document.createElement("button");

    tab.type = "button";
    tab.className = "service-application-tab";
    tab.id = `service-application-tab-${index}`;

    tab.setAttribute("role", "tab");
    tab.setAttribute("aria-controls", "service-application-panel");

    tab.setAttribute("aria-selected", "false");
    tab.tabIndex = -1;

    const label = document.createElement("span");
    label.textContent = application.title;

    const arrow = document.createElement("i");
    arrow.className = "fa-solid fa-chevron-right";
    arrow.setAttribute("aria-hidden", "true");

    tab.append(label, arrow);

    tab.addEventListener("click", () => {
      activateApplication(index);
    });

    tabsContainer.appendChild(tab);

    const option = document.createElement("option");

    option.value = index;
    option.textContent = application.title;

    select.appendChild(option);
  });

  const tabs = Array.from(
    tabsContainer.querySelectorAll(".service-application-tab"),
  );

  /* ==================================================
     SWITCH APPLICATION
  ================================================== */

  function activateApplication(index, moveFocus = false) {
    const application = applications[index];

    if (!application) return;

    activeIndex = index;

    tabs.forEach((tab, tabIndex) => {
      const isActive = tabIndex === index;

      tab.classList.toggle("active", isActive);

      tab.setAttribute("aria-selected", String(isActive));

      tab.tabIndex = isActive ? 0 : -1;
    });

    panel.setAttribute("aria-labelledby", tabs[index].id);

    image.src = application.image;
    image.alt = `${application.title} research and testing`;

    title.textContent = application.title;

    // Descriptions contain trusted, predefined HTML
    // for italicising scientific organism names.
    description.innerHTML = application.description;

    select.value = String(index);

    panel.classList.remove("is-changing");

    void panel.offsetWidth;

    panel.classList.add("is-changing");

    if (moveFocus) {
      tabs[index].focus({ preventScroll: true });
    }
  }

  /* ==================================================
     MOBILE SELECTOR
  ================================================== */

  select.addEventListener("change", (event) => {
    activateApplication(Number(event.target.value));
  });

  /* ==================================================
     KEYBOARD NAVIGATION
  ================================================== */

  tabsContainer.addEventListener("keydown", (event) => {
    let nextIndex = activeIndex;

    switch (event.key) {
      case "ArrowDown":
        nextIndex = (activeIndex + 1) % applications.length;
        break;

      case "ArrowUp":
        nextIndex =
          (activeIndex - 1 + applications.length) % applications.length;
        break;

      case "Home":
        nextIndex = 0;
        break;

      case "End":
        nextIndex = applications.length - 1;
        break;

      default:
        return;
    }

    event.preventDefault();

    activateApplication(nextIndex, true);
  });

  /* ==================================================
     INITIAL APPLICATION
  ================================================== */

  activateApplication(0);
});
