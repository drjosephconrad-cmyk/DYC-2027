window.HDYC_PAY = {
  recipient: "Atuhairwe Harriet — Treasurer",
  mobile: [["Airtel Money","0700990520","0700 990 520"],["MTN Mobile Money","0774120957","0774 120 957"]],
  bank: { name: "Centenary Bank", branch: "Hoima Branch", accName: "Hoima Diocese Youth Apostolate", accNo: "3201331803" },
  copy: function (text) {
    function done() { if (window.HDYC) HDYC.toast("Copied: " + text, "ok"); }
    if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(text).then(done, done); return; }
    var t = document.createElement("textarea"); t.value = text; t.style.position = "fixed"; t.style.opacity = "0";
    document.body.appendChild(t); t.select();
    try { document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(t); done();
  },
  mobileHTML: function () {
    var P = window.HDYC_PAY;
    return P.mobile.map(function (m) {
      return '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:10px 0;border-bottom:1px solid var(--line)"><div><div class="small muted">' + m[0] + '</div><b style="font-size:1.2rem;color:var(--navy)">' + m[2] + '</b></div><button class="btn btn-navy" type="button" data-copy="' + m[1] + '" style="padding:8px 14px">Copy</button></div>';
    }).join("") + '<p class="small" style="margin:10px 0 0">Registered recipient: <b>' + P.recipient + '</b></p>';
  },
  bankHTML: function () {
    var B = window.HDYC_PAY.bank;
    return '<div class="small muted">' + B.name + ' · ' + B.branch + '</div><div class="small muted" style="margin-top:6px">Account name</div><b>' + B.accName + '</b>'
      + '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:8px"><div><div class="small muted">Account number</div><b style="font-size:1.3rem;color:var(--navy)">' + B.accNo + '</b></div>'
      + '<button class="btn btn-navy" type="button" data-copy="' + B.accNo + '" style="padding:8px 14px">Copy</button></div>'
      + '<button class="btn btn-ghost dark btn-block" type="button" style="margin-top:10px" data-copy="' + B.name + ', ' + B.branch + '. Account name: ' + B.accName + '. Account number: ' + B.accNo + '">Copy all bank details</button>';
  }
};
document.addEventListener("click", function (e) {
  var b = e.target.closest && e.target.closest("[data-copy]");
  if (b) window.HDYC_PAY.copy(b.getAttribute("data-copy"));
});
