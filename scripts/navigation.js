(() => {
  const navbar = document.querySelector(".navbar");

  if (!navbar) return;

  const menu = navbar.querySelector(".menu-toggle");
  const groups = navbar.querySelectorAll(".dropdown");
  const mobile = window.matchMedia("(max-width: 1000px)");

  if (!menu) return;

  let preview = null;

  function expand(button, open) {
    button.setAttribute("aria-expanded", String(open));

    if (button === menu) {
      button.setAttribute(
        "aria-label",
        open ? "Close navigation menu" : "Open navigation menu",
      );
    }
  }

  function showGroup(active, hovering = false) {
    preview = hovering ? active : null;

    groups.forEach((group) => {
      expand(group.querySelector("button"), group === active);
    });
  }

  function closeNavigation() {
    showGroup(null);
    expand(menu, false);
  }

  // Mobile hamburger

  menu.addEventListener("click", () => {
    const open = menu.getAttribute("aria-expanded") === "true";

    showGroup(null);
    expand(menu, !open);
  });

  // Dropdown navigation

  groups.forEach((group) => {
    const button = group.querySelector("button");

    button.addEventListener("click", () => {
      const open = button.getAttribute("aria-expanded") === "true";

      showGroup(open && preview !== group ? null : group);
    });

    group.addEventListener("pointerenter", (event) => {
      if (!mobile.matches && event.pointerType === "mouse") {
        showGroup(group, true);
      }
    });

    group.addEventListener("pointerleave", (event) => {
      if (
        !mobile.matches &&
        event.pointerType === "mouse" &&
        !group.contains(document.activeElement)
      ) {
        showGroup(null);
      }
    });

    group.addEventListener("focusout", (event) => {
      if (!group.contains(event.relatedTarget)) {
        expand(button, false);

        if (preview === group) {
          preview = null;
        }
      }
    });
  });

  // Close when clicking outside or selecting a link

  document.addEventListener("click", (event) => {
    if (!navbar.contains(event.target) || event.target.closest("a")) {
      closeNavigation();
    }
  });

  // Close when keyboard focus leaves navigation

  navbar.addEventListener("focusout", (event) => {
    if (event.relatedTarget && !navbar.contains(event.relatedTarget)) {
      closeNavigation();
    }
  });

  // Escape key support

  navbar.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;

    const active = navbar.querySelector(
      '.dropdown button[aria-expanded="true"]',
    );

    if (active) {
      active.focus();
      showGroup(null);
    } else if (mobile.matches) {
      menu.focus();
      closeNavigation();
    }
  });

  // Reset navigation when switching screen sizes

  mobile.addEventListener("change", closeNavigation);
})();
