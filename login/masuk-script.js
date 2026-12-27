document.querySelector(".back-button")?.addEventListener("click", () => {
  const referrer = document.referrer;
  const cameFromSameSite = referrer && new URL(referrer).origin === window.location.origin;

  if (cameFromSameSite && window.history.length > 1) {
    window.history.back();
  } else {
    window.location.assign("/");
  }
});

document.querySelectorAll(".password-toggle").forEach((passwordToggle) => {
  const passwordInput = passwordToggle
    .closest(".username-field")
    .querySelector("input");
  const fieldLabel = passwordInput.name === "password-confirmation"
    ? "konfirmasi password"
    : "password";

  passwordToggle.addEventListener("click", () => {
    const isVisible = passwordInput.type === "password";
    passwordInput.type = isVisible ? "text" : "password";
    passwordToggle.setAttribute("aria-pressed", String(isVisible));
    passwordToggle.setAttribute(
      "aria-label",
      `${isVisible ? "Sembunyikan" : "Tampilkan"} ${fieldLabel}`
    );
  });
});
