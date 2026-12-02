const emailAddress = document.getElementById("contact-address");
const copyButton = document.getElementById("copy-email");
const copyStatus = document.getElementById("copy-email-status");

emailAddress.addEventListener("click", () => emailAddress.select());
copyButton.addEventListener("click", async () => {
  copyStatus.textContent = "";
  try {
    await navigator.clipboard.writeText(emailAddress.value);
    copyStatus.textContent = copyButton.dataset.copied;
  } catch {
    emailAddress.focus();
    emailAddress.select();
    if (document.execCommand("copy")) {
      copyButton.focus();
      copyStatus.textContent = copyButton.dataset.copied;
    } else {
      copyStatus.textContent = copyButton.dataset.manual;
    }
  }
});
copyButton.hidden = false;
