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

const accountPickerTrigger = document.querySelector("#account-picker-trigger");

if (accountPickerTrigger) {
  const bankPicker = document.querySelector("#bank-picker");
  const bankSheetClose = document.querySelector(".bank-sheet-close");
  const accountName = document.querySelector(".account-name");
  const accountLogo = document.querySelector("#account-logo");
  const bankOptions = [...document.querySelectorAll(".bank-option")];

  const closeBankPicker = () => {
    bankPicker.hidden = true;
    accountPickerTrigger.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
    accountPickerTrigger.focus();
  };

  accountPickerTrigger.addEventListener("click", () => {
    bankPicker.hidden = false;
    accountPickerTrigger.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
    bankOptions.find((option) => option.getAttribute("aria-checked") === "true").focus();
  });

  bankSheetClose.addEventListener("click", closeBankPicker);

  bankPicker.addEventListener("click", (event) => {
    if (event.target === bankPicker) closeBankPicker();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !bankPicker.hidden) closeBankPicker();
  });

  bankOptions.forEach((option) => {
    option.addEventListener("click", () => {
      bankOptions.forEach((item) => item.setAttribute("aria-checked", String(item === option)));
      accountName.textContent = option.dataset.name;
      accountLogo.className = `account-logo ${option.dataset.brand}`;
      accountLogo.innerHTML = option.querySelector(".bank-logo").innerHTML;
      closeBankPicker();
    });
  });
}
