const CONTACT = "○○○";
const MAILTO_TO = "○○○";
const MAILTO_SUBJECT = "【リファラル採用】エントリー（綿半ソリューションズ）";

document.getElementById("year").textContent = new Date().getFullYear();
document.getElementById("contactText").textContent = CONTACT;

const toast = document.getElementById("toast");
let toastTimer = null;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 1600);
}

async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    showToast("コピーしました");
  } catch (e) {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand("copy");
    textarea.remove();
    showToast("コピーしました");
  }
}

document.getElementById("copyContact").addEventListener("click", () => {
  copyToClipboard(CONTACT);
});

document.getElementById("entryForm").addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const from = document.getElementById("from").value.trim();
  const role = document.getElementById("role").value.trim();
  const ref = document.getElementById("ref").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!from) {
    showToast("連絡先を入力してください");
    document.getElementById("from").focus();
    return;
  }

  const bodyLines = [
    "綿半ソリューションズ株式会社 リファラル採用 エントリー",
    "--------------------------------------------",
    `お名前：${name || "（未入力）"}`,
    `連絡先：${from}`,
    `興味のある領域：${role || "（未選択）"}`,
    `紹介者：${ref || "（未入力）"}`,
    "",
    "ひとこと：",
    message || "（未入力）",
    "",
    "※本メールはリファラル採用ページから送信されています。"
  ];

  const mailto =
    `mailto:${encodeURIComponent(MAILTO_TO)}` +
    `?subject=${encodeURIComponent(MAILTO_SUBJECT)}` +
    `&body=${encodeURIComponent(bodyLines.join("\n"))}`;

  window.location.href = mailto;
});