document.querySelector(".login-button")?.addEventListener("click", (event) => {
  event.preventDefault();
  window.top.location.assign(event.currentTarget.href);
});

document.querySelector(".register-button")?.addEventListener("click", (event) => {
  event.preventDefault();
  window.top.location.assign(event.currentTarget.href);
});

document.querySelectorAll(
  '.bottom-navigation-item[aria-label="Deposit"], .bottom-navigation-item[aria-label="Akun"]'
).forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    window.top.location.assign(event.currentTarget.href);
  });
});

document.querySelectorAll(".category-button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".category-button").forEach((categoryButton) => {
      categoryButton.setAttribute("aria-pressed", String(categoryButton === button));
    });
  });
});

const openPromotion = () => {
  if (window.parent !== window) {
    window.parent.location.hash = "promosi";
  } else {
    window.location.href = "/#promosi";
  }
};

document.querySelectorAll(".category-button-promosi").forEach((button) => {
  button.addEventListener("click", openPromotion);
});

document.querySelectorAll('.bottom-navigation-item[aria-label="Promosi"]').forEach((button) => {
  button.addEventListener("click", openPromotion);
});
