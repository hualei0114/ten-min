/* 獨立網站才需要的東西：提醒怎麼開，進度才不會不見 */
(() => {
  const ua = navigator.userAgent, line = /\bLine\//i.test(ua), ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  const home = navigator.standalone === true || matchMedia("(display-mode: standalone)").matches, KEY = "ten-min-tip", $ = id => document.getElementById(id);
  try { navigator.storage?.persist?.() } catch {}
  let seen = false; try { seen = localStorage.getItem(KEY) === "1" } catch {}
  const show = (t, p, x) => { $("tipT").textContent = t; $("tipP").textContent = p; $("tipX").hidden = !x; $("tip").hidden = false };
  if (line) show("先不要在 LINE 裡做", "在這裡做的紀錄可能會不見。請點右上角或右下角的選單，選「用預設瀏覽器開啟」。", false);
  else if (ios && !home && !seen) show("先加到主畫面再開始", "用 Safari 點「分享」，再選「加入主畫面」。之後每天都從主畫面的圖示打開，紀錄才會接得上。", true);
  $("tipX").onclick = () => { $("tip").hidden = true; try { localStorage.setItem(KEY, "1") } catch {} };
})();
