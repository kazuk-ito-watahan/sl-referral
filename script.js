// ====== 設定（ここだけ差し替えればOK）======
const CONTACT = "○○○"; 
// 例）"recruit@xxxx.co.jp" / "03-1234-5678" / "人事 採用担当：山田"

const MAILTO_TO = "○○○"; 
// 例）"recruit@xxxx.co.jp"

const MAILTO_SUBJECT = "【リファラル採用】エントリー（綿半ソリューションズ）";
// ===========================================

// 年号
document.getElementById("year").textContent = new Date().getFullYear();

// 連絡先を各所へ反映
function setText(id, text) {
  const el = document.getElementById(id);
  if (el) {
    el.textContent = text;
  }
}

setText("contactText", CONTACT);
setText("contactTextFooter", CONTACT);

// Toast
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

// Clipboard copy
async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    showToast("コピーしました");
  } catch (error) {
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

document.getElementById("copyContactFooter").addEventListener("click", () => {
  copyToClipboard(CONTACT);
});

document.getElementById("copyContactTop").addEventListener("click", () => {
  copyToClipboard(CONTACT);
});

// Form submit => mailto
document.getElementById("entryForm").addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const from = document.getElementById("from").value.trim();
  const role = document.getElementById("role").value.trim();
  const ref = document.getElementById("ref").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!from) {
    showToast("連絡先（必須）を入力してください");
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
    "※本メールはLP（QRコード）から送信されています。"
  ];

  const mailto =
    `mailto:${encodeURIComponent(MAILTO_TO)}` +
    `?subject=${encodeURIComponent(MAILTO_SUBJECT)}` +
    `&body=${encodeURIComponent(bodyLines.join("\n"))}`;

  window.location.href = mailto;
  showToast("メール作成画面を開きます");
});