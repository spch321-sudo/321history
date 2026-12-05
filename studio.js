/* 321教會歷史 · 經文美圖工作室（studio.js）
   ‧ 線上：嵌入 321互動聖經的完整工作室（9 版型／4 尺寸／相片／Pexels／AI 生圖／配樂／錄音／卡片影片／自拍影片／我的作品）
   ‧ 離線或嵌入失敗：簡易版（版面不重疊、依相片亮度加深遮罩、一鍵調整、有相片輸出 JPEG），並載入 media.js 補上小智寫祝福、配樂、錄音／卡片影片／自拍影片、我的作品
   ES2017。繪圖核心取自 321舊約導讀（321-bible-app-v2-card-readability 規格）。 */
(function () {
'use strict';
var I18N = {"zh": {"fellowshipName": "國度321空中團契", "cardBless": "願神賜福你！", "studioT": "經文美圖", "cTpl": "版型", "cSize": "尺寸", "cBorder": "邊框", "cFs": "字級", "cPhoto": "背景相片", "cText": "經文／金句", "cRef": "出處", "cNote": "領受（可留空）", "cNotePH": "寫下你的領受……", "cTo": "送給（可留空）", "cToPH": "例如：親愛的媽媽", "cTop": "團體名稱", "cSignL": "落款", "saveImg": "存到相簿", "share": "分享", "pickPhoto": "從相簿選", "noPhoto": "移除相片", "cardAuto": "✨ 一鍵調整", "cardAutoOk": "目前的尺寸與字級已經合適", "cardAutoDone": "已選「{0}」與合適字級", "cardWarnVerse": "經文太長，已縮到最小仍放不下；建議改用直式 9:16，或按「一鍵調整」。", "cardWarnNote": "領受放不下，已省略或截短；建議改用直式 9:16，或按「一鍵調整」。", "sz916": "直式 9:16", "sz45": "直式 4:5", "szSq": "方形", "szWide": "橫式", "cfs0": "小一點", "cfs1": "標準", "cfs2": "大", "cfs3": "特大", "cfs4": "超大", "bd_classic": "古典雙框", "bd_corner": "雅緻角飾", "bd_inline": "內斂細線", "bd_dots": "珠鏈點框", "bd_ornate": "華麗花角", "bd_none": "無邊框", "holdT": "長按圖片存到相簿", "holdS": "長按下面的圖片，選「加入照片」就會存進相簿。", "photoBad": "這張相片讀不進來，換一張試試", "close": "關閉"}, "zs": {"fellowshipName": "国度321空中团契", "cardBless": "愿神赐福你！", "studioT": "经文美图", "cTpl": "版型", "cSize": "尺寸", "cBorder": "边框", "cFs": "字级", "cPhoto": "背景相片", "cText": "经文／金句", "cRef": "出处", "cNote": "领受（可留空）", "cNotePH": "写下你的领受……", "cTo": "送给（可留空）", "cToPH": "例如：亲爱的妈妈", "cTop": "团体名称", "cSignL": "落款", "saveImg": "存到相簿", "share": "分享", "pickPhoto": "从相簿选", "noPhoto": "移除相片", "cardAuto": "✨ 一键调整", "cardAutoOk": "目前的尺寸与字级已经合适", "cardAutoDone": "已选「{0}」与合适字级", "cardWarnVerse": "经文太长，已缩到最小仍放不下；建议改用直式 9:16，或按「一键调整」。", "cardWarnNote": "领受放不下，已省略或截短；建议改用直式 9:16，或按「一键调整」。", "sz916": "直式 9:16", "sz45": "直式 4:5", "szSq": "方形", "szWide": "横式", "cfs0": "小一点", "cfs1": "标准", "cfs2": "大", "cfs3": "特大", "cfs4": "超大", "bd_classic": "古典双框", "bd_corner": "雅致角饰", "bd_inline": "内敛细线", "bd_dots": "珠链点框", "bd_ornate": "华丽花角", "bd_none": "无边框", "holdT": "长按图片存到相簿", "holdS": "长按下面的图片，选「加入照片」就会存进相簿。", "photoBad": "这张相片读不进来，换一张试试", "close": "关闭"}, "en": {"fellowshipName": "Kingdom 321 Air Fellowship", "cardBless": "God bless you!", "studioT": "Verse picture", "cTpl": "Style", "cSize": "Size", "cBorder": "Border", "cFs": "Text size", "cPhoto": "Background photo", "cText": "Verse / key line", "cRef": "Reference", "cNote": "Reflection (optional)", "cNotePH": "Write what you received…", "cTo": "To (optional)", "cToPH": "e.g. Dear Mum", "cTop": "Group name", "cSignL": "Signature", "saveImg": "Save image", "share": "Share", "pickPhoto": "From my photos", "noPhoto": "Remove photo", "cardAuto": "✨ Auto-fit", "cardAutoOk": "Current size and text size already fit", "cardAutoDone": "Chose \"{0}\" and a fitting text size", "cardWarnVerse": "The verse is too long even at the smallest size. Try 9:16 portrait or tap Auto-fit.", "cardWarnNote": "The note did not fit and was shortened or left out. Try 9:16 portrait or tap Auto-fit.", "sz916": "Story 9:16", "sz45": "Portrait 4:5", "szSq": "Square", "szWide": "Landscape", "cfs0": "Smaller", "cfs1": "Normal", "cfs2": "Large", "cfs3": "Larger", "cfs4": "Largest", "bd_classic": "Classic", "bd_corner": "Corners", "bd_inline": "Fine line", "bd_dots": "Dots", "bd_ornate": "Ornate", "bd_none": "None", "holdT": "Press and hold to save", "holdS": "Press and hold the picture below and choose \"Add to Photos\".", "photoBad": "That photo could not be loaded — try another", "close": "Close"}};
(function () {
  var x = {
    zh: { appName: '321教會歷史', tplNavy: '深藍', tplPaper: '紙本', tplDawn: '晨曦', tplGrace: '恩典綠', tplRose: '玫瑰', tplSky: '天空', tplLinen: '亞麻', tplNight: '夜', tplPlain: '純白' },
    zs: { appName: '321教会历史', tplNavy: '深蓝', tplPaper: '纸本', tplDawn: '晨曦', tplGrace: '恩典绿', tplRose: '玫瑰', tplSky: '天空', tplLinen: '亚麻', tplNight: '夜', tplPlain: '纯白' },
    en: { appName: '321 Church History', tplNavy: 'Navy', tplPaper: 'Paper', tplDawn: 'Dawn', tplGrace: 'Grace', tplRose: 'Rose', tplSky: 'Sky', tplLinen: 'Linen', tplNight: 'Night', tplPlain: 'Plain' }
  };
  for (var l in x) for (var k in x[l]) I18N[l][k] = x[l][k];
})();
var HOST = { lang: function () { return 'zh'; }, toast: function (m) { try { alert(m); } catch (e) {} }, esc: null };
var STUDIO_URL = window.K321_BIBLE_STUDIO || 'https://spch321-sudo.github.io/bible/?embed=studio#/studio';
var MEDIA_SRC = 'media.js';
function L() { var l = HOST.lang(); return l === 'en' ? 'en' : (l === 'zs' ? 'zs' : 'zh'); }
function isEN() { return L() === 'en'; }
function isZS() { return L() === 'zs'; }
function T(k) { var d = I18N[L()] || I18N.zh, s = d[k]; if (s == null) s = I18N.zh[k]; if (s == null) s = k; if (arguments.length > 1) { for (var i = 1; i < arguments.length; i++) s = s.replace('{' + (i - 1) + '}', arguments[i]); } return s; }
function X3(zh, en) { var l = L(); return l === 'en' ? en : zh; }
function eachA(a, f) { for (var i = 0; i < a.length; i++) f(a[i], i); }
function trim(s) { return String(s == null ? '' : s).replace(/^\s+|\s+$/g, ''); }
function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function toast(m, ms) { try { HOST.toast(m, ms); } catch (e) {} }
function $(s, r) { return (r || document).querySelector(s); }
function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
var CKEY = 'hist321.card';
var S = { card: { tpl: 'paper', size: 't', border: 'classic', fs: 1, to: '', top: '', sign: '' } };
try { var sv = JSON.parse(localStorage.getItem(CKEY) || 'null'); if (sv) for (var k0 in sv) S.card[k0] = sv[k0]; } catch (e) {}
function saveCard() { try { localStorage.setItem(CKEY, JSON.stringify(S.card)); } catch (e) {} }
var studio = { t: '', ref: '', n: '', n0: '', plain: false };
/* ===== 繪圖核心（取自 321舊約導讀）===== */
var CARD_TPL = {
  navy: { n: 'tplNavy', bg: ['#123F92', '#0D3988', '#071A42'], glow: 'rgba(212,166,91,.30)', ink: '#F2ECDD', accent: '#F7EFDC', gold: '#D4A65B', sub: '#BBA98A', frame: 'rgba(212,166,91,.42)' },
  paper: { n: 'tplPaper', bg: ['#FBF8F1', '#F4EFE3', '#EDE6D6'], glow: 'rgba(212,166,91,.45)', ink: '#3A3122', accent: '#23211C', gold: '#A9762F', sub: '#6C614D', frame: 'rgba(169,118,47,.34)' },
  dawn: { n: 'tplDawn', bg: ['#FFF6EC', '#FBE9D2', '#F6D9B8'], glow: 'rgba(255,214,150,.6)', ink: '#3A2A1A', accent: '#8A4B16', gold: '#C97A22', sub: '#71563C', frame: 'rgba(181,101,29,.30)' },
  grace: { n: 'tplGrace', bg: ['#F2F7F1', '#E4EFE6', '#D6E7DA'], glow: 'rgba(160,200,170,.5)', ink: '#1C2E26', accent: '#255943', gold: '#3C8A64', sub: '#4B6356', frame: 'rgba(46,106,80,.28)' },
  rose: { n: 'tplRose', bg: ['#FCF5F3', '#F6E7E3', '#EFD8D2'], glow: 'rgba(220,160,150,.45)', ink: '#33221E', accent: '#8A3D2E', gold: '#B36A54', sub: '#715650', frame: 'rgba(154,74,58,.28)' },
  sky: { n: 'tplSky', bg: ['#F1F7FB', '#DFEEF6', '#CFE4F0'], glow: 'rgba(150,200,230,.5)', ink: '#1B2A33', accent: '#1E5270', gold: '#2E7DA0', sub: '#49606C', frame: 'rgba(37,96,128,.28)' },
  linen: { n: 'tplLinen', bg: ['#F7F4EE', '#EFEAE0', '#E6DFD2'], glow: 'rgba(200,190,170,.4)', ink: '#2A2620', accent: '#4A4234', gold: '#8A7A5A', sub: '#635D51', frame: 'rgba(90,80,64,.26)' },
  night: { n: 'tplNight', bg: ['#101E1B', '#16302A', '#0E2420'], glow: 'rgba(232,201,122,.26)', ink: '#EDEAE0', accent: '#E8C97A', gold: '#E8C97A', sub: '#9FB0AA', frame: 'rgba(232,201,122,.34)' },
  plain: { n: 'tplPlain', bg: ['#FFFFFF', '#FFFFFF', '#FFFFFF'], glow: 'rgba(0,0,0,0)', ink: '#23211C', accent: '#0D3988', gold: '#A9762F', sub: '#6B6255', frame: 'rgba(13,57,136,.22)' }
};
var CARD_ORDER = ['navy', 'paper', 'dawn', 'grace', 'rose', 'sky', 'linen', 'night', 'plain'];
var CARD_SIZES = { p: [1080, 1920, 'sz916'], t: [1080, 1350, 'sz45'], s: [1080, 1080, 'szSq'], w: [1920, 1080, 'szWide'] };
var CARD_BORDERS = ['classic', 'corner', 'inline', 'dots', 'ornate', 'none'];
var CARD_FS = [[0.9, 'cfs0'], [1, 'cfs1'], [1.2, 'cfs2'], [1.45, 'cfs3'], [1.7, 'cfs4']];
var photoImg = null, photoBy = '';
var NO_START = '，。、；：？！）」』】》〉·…—％', NO_END = '（「『【《〈';
function cardSerif() { return isZS() ? '"Noto Serif SC","Songti SC","STSong","SimSun",Georgia,serif' : (isEN() ? 'Georgia,"Times New Roman",serif' : '"Noto Serif TC","Songti TC","PMingLiU",Georgia,serif'); }
function cardSans() { return isZS() ? '"Noto Sans SC","PingFang SC","Microsoft YaHei",sans-serif' : (isEN() ? '-apple-system,"Segoe UI",Roboto,Arial,sans-serif' : '"Noto Sans TC","PingFang TC","Microsoft JhengHei",sans-serif'); }
function rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
function wrapText(ctx, text, maxW) {
  var out = [];
  eachA(String(text || '').split('\n'), function (par) {
    if (!par) { out.push(''); return; } var line = '';
    if (isEN()) { eachA(par.split(/\s+/), function (w) { if (!w) return; var pr = line ? line + ' ' + w : w; if (ctx.measureText(pr).width > maxW && line) { out.push(line); line = w; } else line = pr; }); out.push(line); return; }
    for (var i = 0; i < par.length; i++) {
      var ch = par.charAt(i);
      if (ctx.measureText(line + ch).width > maxW && line) {
        if (NO_START.indexOf(ch) >= 0) { line += ch; continue; }
        var carry = ''; while (line.length > 1 && NO_END.indexOf(line.charAt(line.length - 1)) >= 0) { carry = line.charAt(line.length - 1) + carry; line = line.slice(0, -1); }
        out.push(line); line = carry + ch;
      } else line += ch;
    }
    out.push(line);
  });
  return out;
}
function coverDraw(ctx, img, x, y, w, h) { var ir = img.width / img.height, r = w / h, sw, sh, sx, sy; if (ir > r) { sh = img.height; sw = sh * r; sx = (img.width - sw) / 2; sy = 0; } else { sw = img.width; sh = sw / r; sx = 0; sy = (img.height - sh) / 2; } ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h); }
function drawBorder(ctx, W, H, pad, F, Tp) {
  var B = S.card.border; if (B === 'none') return;
  var line = Tp.frame, line2 = Tp.frame.replace(/[\d.]+\)$/, '0.55)'), gold = Tp.gold, m = pad * .5, x = m, y = m, w = W - m * 2, h = H - m * 2, Rr = Math.round(18 * F);
  if (B === 'classic') {
    ctx.strokeStyle = line; ctx.lineWidth = Math.max(2, W * .0022); rr(ctx, x, y, w, h, Rr); ctx.stroke();
    ctx.strokeStyle = line2; ctx.lineWidth = Math.max(1, W * .0009); rr(ctx, x + 9 * F, y + 9 * F, w - 18 * F, h - 18 * F, Math.round(12 * F)); ctx.stroke();
    ctx.fillStyle = gold; eachA([[x, y], [x + w, y], [x, y + h], [x + w, y + h]], function (p) { ctx.beginPath(); ctx.arc(p[0], p[1], Math.round(5 * F), 0, 7); ctx.fill(); });
  } else if (B === 'corner') {
    ctx.strokeStyle = gold; ctx.lineWidth = Math.max(2, W * .003); ctx.lineCap = 'round'; var Lg = Math.round(56 * F);
    var seg = function (cx, cy, dx, dy) { ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + dx * Lg, cy); ctx.moveTo(cx, cy); ctx.lineTo(cx, cy + dy * Lg); ctx.stroke(); };
    seg(x, y, 1, 1); seg(x + w, y, -1, 1); seg(x, y + h, 1, -1); seg(x + w, y + h, -1, -1); ctx.lineCap = 'butt';
  } else if (B === 'inline') { ctx.strokeStyle = line2; ctx.lineWidth = Math.max(1, W * .0013); rr(ctx, x + 6 * F, y + 6 * F, w - 12 * F, h - 12 * F, Math.round(14 * F)); ctx.stroke(); }
  else if (B === 'dots') {
    ctx.fillStyle = line2; var r0 = Math.max(2, W * .0026), gap = Math.round(26 * F), ex = x + 6 * F, ey = y + 6 * F, ew = w - 12 * F, eh = h - 12 * F, px2, py2;
    var dot = function (a, b) { ctx.beginPath(); ctx.arc(a, b, r0, 0, 7); ctx.fill(); };
    for (px2 = ex; px2 <= ex + ew; px2 += gap) { dot(px2, ey); dot(px2, ey + eh); } for (py2 = ey; py2 <= ey + eh; py2 += gap) { dot(ex, py2); dot(ex + ew, py2); }
  } else if (B === 'ornate') {
    ctx.strokeStyle = line; ctx.lineWidth = Math.max(2, W * .0022); rr(ctx, x, y, w, h, Rr); ctx.stroke();
    ctx.strokeStyle = gold; ctx.lineWidth = Math.max(1.5, W * .0016); ctx.lineCap = 'round'; var L2 = Math.round(34 * F), o = Math.round(16 * F);
    var flo = function (cx, cy, dx, dy) { ctx.beginPath(); ctx.moveTo(cx + dx * o, cy + dy * o); ctx.lineTo(cx + dx * (o + L2), cy + dy * o); ctx.moveTo(cx + dx * o, cy + dy * o); ctx.lineTo(cx + dx * o, cy + dy * (o + L2)); ctx.stroke(); ctx.fillStyle = gold; ctx.beginPath(); ctx.arc(cx + dx * o, cy + dy * o, Math.round(4.5 * F), 0, 7); ctx.fill(); };
    flo(x, y, 1, 1); flo(x + w, y, -1, 1); flo(x, y + h, 1, -1); flo(x + w, y + h, -1, -1); ctx.lineCap = 'butt';
  }
}
/* 相片當背景時，依相片上／中／下三段「最不利」的亮度加深遮罩，讓文字對比約 5:1 以上 */
function relLum(r, g, b) { var f = function (v) { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }; return .2126 * f(r) + .7152 * f(g) + .0722 * f(b); }
function hexRGB(h) { h = String(h).replace('#', ''); return [parseInt(h.slice(0, 2), 16) || 0, parseInt(h.slice(2, 4), 16) || 0, parseInt(h.slice(4, 6), 16) || 0]; }
function scrimAlphas(img, Tp, bg) {
  var base = [.46, .66, .56], out = base.slice();
  try {
    var c = document.createElement('canvas'); c.width = 8; c.height = 12; var x = c.getContext('2d'); coverDraw(x, img, 0, 0, 8, 12);
    var d = x.getImageData(0, 0, 8, 12).data, ink = hexRGB(Tp.ink), inkL = relLum(ink[0], ink[1], ink[2]);
    for (var b = 0; b < 3; b++) {
      var cells = [], row, col, a = base[b], i;
      for (row = b * 4; row < b * 4 + 4; row++) for (col = 0; col < 8; col++) { i = (row * 8 + col) * 4; cells.push([d[i], d[i + 1], d[i + 2]]); }
      for (; a < .9; a += .03) {
        var worst = 99; for (i = 0; i < cells.length; i++) { var p = cells[i], L = relLum(p[0] * (1 - a) + bg[0] * a, p[1] * (1 - a) + bg[1] * a, p[2] * (1 - a) + bg[2] * a); worst = Math.min(worst, (Math.max(L, inkL) + .05) / (Math.min(L, inkL) + .05)); }
        if (worst >= 5) break;
      }
      out[b] = +Math.min(.9, a).toFixed(2);
    }
  } catch (e) { }
  return out;
}
var cardOverflow = '';
function drawCard(cv, c, W, H) {
  var ctx = cv.getContext('2d'); cv.width = W; cv.height = H; cardOverflow = '';
  var Tp = CARD_TPL[S.card.tpl] || CARD_TPL.navy; if (photoImg) { var Tq = {}; for (var tk0 in Tp) Tq[tk0] = Tp[tk0]; Tq.sub = Tp.ink; Tp = Tq; }
  var F = W / 1080, pad = Math.round(W * .085), iw = W - pad * 2, sans = cardSans(), serif = cardSerif(), FB = Math.min(1.8, Math.max(.85, +S.card.fs || 1));
  var g = ctx.createLinearGradient(0, 0, W * .3, H); g.addColorStop(0, Tp.bg[0]); g.addColorStop(.55, Tp.bg[1]); g.addColorStop(1, Tp.bg[2]); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  if (photoImg) {
    coverDraw(ctx, photoImg, 0, 0, W, H); var hx = Tp.bg[1].replace('#', ''), R0 = parseInt(hx.slice(0, 2), 16), G0 = parseInt(hx.slice(2, 4), 16), B0 = parseInt(hx.slice(4, 6), 16);
    var sc = ctx.createLinearGradient(0, 0, 0, H), rgb = 'rgba(' + R0 + ',' + G0 + ',' + B0 + ','; var sa = scrimAlphas(photoImg, Tp, [R0, G0, B0]); sc.addColorStop(0, rgb + sa[0] + ')'); sc.addColorStop(.5, rgb + sa[1] + ')'); sc.addColorStop(1, rgb + sa[2] + ')'); ctx.fillStyle = sc; ctx.fillRect(0, 0, W, H);
  }
  var rg = ctx.createRadialGradient(W * .84, H * .10, 10, W * .84, H * .10, W * .75); rg.addColorStop(0, Tp.glow); rg.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);
  drawBorder(ctx, W, H, pad, F, Tp);
  var grp = trim(S.card.top) || T('fellowshipName'), grpSz = Math.round(30 * F * FB), grpY = pad + Math.round(30 * F) + grpSz;
  while (grpSz > Math.round(16 * F)) { ctx.font = '600 ' + grpSz + 'px ' + sans; if (ctx.measureText(grp).width <= iw - 80 * F) break; grpSz -= 2; }
  ctx.textAlign = 'center'; ctx.fillStyle = Tp.sub; ctx.font = '600 ' + grpSz + 'px ' + sans; var gw = ctx.measureText(grp).width; ctx.fillText(grp, W / 2, grpY);
  ctx.strokeStyle = Tp.frame.replace(/[\d.]+\)$/, '0.6)'); ctx.lineWidth = Math.max(1, 1.5 * F);
  eachA([[W / 2 - gw / 2 - 28 * F, -1], [W / 2 + gw / 2 + 28 * F, 1]], function (a) { ctx.beginPath(); ctx.moveTo(a[0], grpY - 9 * F); ctx.lineTo(a[0] + a[1] * 30 * F, grpY - 9 * F); ctx.stroke(); });
  var toName = trim(S.card.to);
  if (toName) { var ts2 = Math.round(40 * F * FB); ctx.fillStyle = Tp.ink; while (ts2 > Math.round(22 * F * FB)) { ctx.font = '600 ' + ts2 + 'px ' + serif; if (ctx.measureText(toName).width <= iw) break; ts2 -= Math.round(2 * F); } ctx.font = '600 ' + ts2 + 'px ' + serif; ctx.fillText(toName, W / 2, grpY + Math.round(80 * F)); }
  var botRoom0 = pad + Math.round(40 * F) + Math.round(30 * F * FB), topRoom = grpY + Math.round((toName ? 120 : 46) * F), botRoom = botRoom0, room = H - topRoom - botRoom;
  var raw = trim(String(c.t || '').replace(/\s+/g, isEN() ? ' ' : '')).replace(/[，、；：,;]+$/, '');
  var verse = isEN() ? ((/^[“"']/.test(raw) ? '' : '“') + raw + (/[”"']$/.test(raw) ? '' : '”')) : ((/^[「『]/.test(raw) ? '' : '「') + raw + (/[」』]$/.test(raw) ? '' : '」'));
  if (c.plain) verse = raw;
  var note = trim(c.n || ''), vs = Math.round(58 * F * FB), vl, vMin = Math.round(24 * F), ns = 0, nl = [], nMin = Math.round(26 * F), ns0 = Math.round(38 * F * FB);
  while (true) { ctx.font = '600 ' + vs + 'px ' + serif; vl = wrapText(ctx, verse, iw); if (vl.length <= (isEN() ? 9 : 7) || vs <= Math.round(28 * F)) break; vs -= Math.round(3 * F); }
  var fixedH = function () { return vs * .9 + vl.length * vs * 1.52 + Math.round(64 * F) + (note ? Math.round(86 * F) : 0); };
  /* 不重疊的縮放順序：經文先縮（下限 24F）→ 領受字級 44→26F → 領受截成「…」→ 放不下就省略領受；縮到最小仍放不下標記 verse */
  var noteFit = function (avail, cutOk) {
    if (avail <= 0) return false;
    for (ns = ns0; ; ns -= Math.round(2 * F)) { ctx.font = ns + 'px ' + sans; nl = wrapText(ctx, note, iw); if (nl.length * ns * 1.76 <= avail) return true; if (ns <= nMin) break; }
    if (!cutOk) return false; var mx = Math.floor(avail / (ns * 1.76)); if (mx < 1) return false;
    nl = nl.slice(0, mx); var ls = nl[mx - 1]; while (ls.length > 1 && ctx.measureText(ls + '…').width > iw) ls = ls.slice(0, -1); nl[mx - 1] = ls + '…'; cardOverflow = 'note'; return true;
  };
  var okL = false, guard = 0;
  while (guard++ < 200) {
    ctx.font = '600 ' + vs + 'px ' + serif; vl = wrapText(ctx, verse, iw); var fx = fixedH();
    if (!note) { if (fx <= room) { okL = true; break; } } else if (noteFit(room - fx, false)) { okL = true; break; }
    if (vs <= vMin) break; vs = Math.max(vMin, vs - Math.round(2 * F));
  }
  if (!okL) {
    if (note && !noteFit(room - fixedH(), true)) { note = ''; nl = []; cardOverflow = 'note'; }
    if (fixedH() > room + 1) cardOverflow = 'verse';
  }
  var total = fixedH() + (note ? nl.length * ns * 1.76 : 0), y = topRoom + Math.max(0, (room - total) / 2);
  ctx.fillStyle = Tp.accent; ctx.font = '600 ' + vs + 'px ' + serif; y += vs * .9; eachA(vl, function (l) { ctx.fillText(l, W / 2, y); y += vs * 1.52; });
  if (c.ref) { ctx.font = Math.round(30 * F) + 'px ' + sans; ctx.fillStyle = Tp.accent; ctx.fillText(c.ref, W / 2, y); } y += Math.round(64 * F);
  if (note) {
    ctx.fillStyle = Tp.gold; ctx.beginPath(); ctx.arc(W / 2, y, Math.round(5 * F), 0, 7); ctx.fill(); ctx.strokeStyle = Tp.gold; ctx.lineWidth = 2.5 * F;
    ctx.beginPath(); ctx.moveTo(W / 2 - 52 * F, y); ctx.lineTo(W / 2 - 16 * F, y); ctx.stroke(); ctx.beginPath(); ctx.moveTo(W / 2 + 16 * F, y); ctx.lineTo(W / 2 + 52 * F, y); ctx.stroke();
    y += Math.round(44 * F) + ns; ctx.textAlign = 'left'; ctx.fillStyle = Tp.ink; ctx.font = ns + 'px ' + sans; eachA(nl, function (l) { ctx.fillText(l, pad, y); y += ns * 1.76; }); ctx.textAlign = 'center';
  }
  var sign = trim(S.card.sign) || T('cardBless'), ss = Math.round(30 * F * FB); ctx.fillStyle = Tp.sub;
  while (ss > Math.round(15 * F * FB)) { ctx.font = '600 ' + ss + 'px ' + sans; if (ctx.measureText(sign).width <= iw) break; ss -= 2; }
  ctx.fillText(sign, W / 2, H - pad * .72 - Math.round(18 * F));
  if (photoBy) { ctx.font = Math.round(16 * F) + 'px ' + sans; ctx.globalAlpha = .7; ctx.fillText('Photo: ' + photoBy + ' / Pexels', W / 2, H - pad * .38); ctx.globalAlpha = 1; }
}
function renderCard() { var sz = CARD_SIZES[S.card.size] || CARD_SIZES.t, cv = document.createElement('canvas'); drawCard(cv, studio, sz[0], sz[1]); try { cardImg = photoImg ? cv.toDataURL('image/jpeg', .92) : cv.toDataURL('image/png'); } catch (e) { cardImg = null; toast(T('photoBad')); } var box = $('#cardPv'); if (box && cardImg) box.innerHTML = '<img src="' + cardImg + '" alt="">'; paintWarn(); }
function paintWarn() { var w = $('#cardWarn'); if (!w) return; w.style.display = cardOverflow ? '' : 'none'; w.textContent = cardOverflow === 'verse' ? T('cardWarnVerse') : (cardOverflow ? T('cardWarnNote') : ''); }
/* 一鍵調整：依序試 (4:5,1.2)(4:5,1)(9:16,1.2)(9:16,1)(9:16,.9)，挑第一組放得下的 */
function cardAutoFit() {
  var cands = [['t', 1.2], ['t', 1], ['p', 1.2], ['p', 1], ['p', .9]], sz0 = S.card.size, fs0 = S.card.fs, pk = cands[cands.length - 1], i;
  for (i = 0; i < cands.length; i++) { S.card.size = cands[i][0]; S.card.fs = cands[i][1]; var sz = CARD_SIZES[cands[i][0]], cv = document.createElement('canvas'); drawCard(cv, studio, Math.round(sz[0] / 2), Math.round(sz[1] / 2)); if (!cardOverflow) { pk = cands[i]; break; } }
  S.card.size = pk[0]; S.card.fs = pk[1]; saveCard();
  return sz0 === pk[0] && +fs0 === pk[1] ? T('cardAutoOk') : T('cardAutoDone', T(CARD_SIZES[pk[0]][2]));
}
function cardBlob(url) { var b = atob(url.split(',')[1]), a = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); return new Blob([a], { type: url.indexOf('data:image/jpeg') === 0 ? 'image/jpeg' : 'image/png' }); }
function cardExt() { return cardImg && cardImg.indexOf('data:image/jpeg') === 0 ? 'jpg' : 'png'; }
function isIOS() { return /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1); }
function now() { return +new Date(); }
function pad(n) { return (n < 10 ? '0' : '') + n; }
function fmtDate(ts) { var d = new Date(ts); return (d.getMonth() + 1) + '/' + d.getDate() + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes()); }
function uid() { return 'w' + now().toString(36) + Math.floor(Math.random() * 46656).toString(36); }
function extractReply(d) { if (!d) return ''; if (typeof d === 'string') return d; var t = ''; if (d.content && d.content.length) { for (var i = 0; i < d.content.length; i++) if (d.content[i].type === 'text' || d.content[i].text) t += d.content[i].text || ''; if (t) return t; } return d.reply || d.text || d.message || (d.choices && d.choices[0] && d.choices[0].message ? d.choices[0].message.content : '') || ''; }
function closeHSheet() { var m = $('#hsheet'); if (m && m.parentNode) m.parentNode.removeChild(m); }
function openHSheet(html) { closeHSheet(); var m = document.createElement('div'); m.id = 'hsheet'; m.className = 'sheet-mask'; m.innerHTML = '<div class="sheet-card">' + html + '</div>'; document.body.appendChild(m); m.onclick = function (e) { if (e.target === m) closeHSheet(); }; return m; }
function stopAll() { try { if (HOST.stopAll) HOST.stopAll(); } catch (e) {} }
var LITECSS = '.sheet-mask{position:fixed;inset:0;z-index:80;background:rgba(0,0,0,.5);display:flex;align-items:flex-end;justify-content:center}.sheet-card{background:var(--card);color:var(--ink);width:100%;max-width:760px;max-height:84vh;overflow:auto;border-radius:18px 18px 0 0;padding:16px 18px 28px}.sheet-title{font-weight:700;color:var(--gold);margin-bottom:8px}.sheet-acts,.sheet-acts2{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px}.sheet-ta{width:100%;min-height:80px;margin-top:8px}.sheet-quote{display:block;font-style:italic;margin:6px 0}.sheet-ref{font-size:.8em;color:var(--sub);margin-left:8px}.sheet-row{margin:8px 0}.sheet-lab{font-size:.8em;color:var(--sub)}' +
 '#studioLite{position:fixed;inset:0;z-index:70;background:var(--bg);color:var(--ink);overflow:auto;-webkit-overflow-scrolling:touch;--serif:Georgia,"Noto Serif TC",serif;--mute:var(--sub);--soft:var(--bg)}' +
 '#studioLite .sl{max-width:760px;margin:0 auto;padding:0 14px calc(40px + env(safe-area-inset-bottom))}' +
 '#studioLite .slh{position:sticky;top:0;z-index:2;display:flex;align-items:center;gap:10px;background:var(--brown,#3b2a1a);color:#f6ead2;padding:10px 12px;padding-top:calc(10px + env(safe-area-inset-top))}' +
 '#studioLite .slh b{flex:1}#studioLite .slh button{background:none;border:0;color:inherit;font-size:1.1em;padding:4px 8px}' +
 '#studioLite .cardpv{margin:12px auto;text-align:center}#studioLite .cardpv img{max-width:100%;max-height:60vh;border-radius:10px;box-shadow:0 4px 18px rgba(0,0,0,.25)}' +
 '#studioLite .card{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:12px 14px;margin:12px 0}' +
 '#studioLite .eyebrow{font-size:.78em;font-weight:700;color:var(--gold);margin:8px 0 4px}' +
 '#studioLite .chips{display:flex;flex-wrap:wrap;gap:6px}#studioLite .chip{border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:999px;padding:5px 12px;font-size:.84em}' +
 '#studioLite .chip.on{background:var(--gold);border-color:var(--gold);color:#fff}' +
 '#studioLite .btn{display:inline-block;background:var(--gold);color:#fff;border:1px solid var(--gold);border-radius:24px;padding:9px 18px;font-size:.92em;margin:4px 6px 4px 0}#studioLite .btn.sm{padding:5px 14px;font-size:.84em}#studioLite .btn.ghost,#studioLite .btn.gold{background:none;color:var(--gold)}#studioLite .btn.pri{background:var(--gold);color:#fff}' +
 '#studioLite .btn.block{display:flex;width:100%;justify-content:center}#studioLite .btn.danger{background:#C0392B;border-color:#C0392B;color:#fff}' +
 '#studioLite .xs{font-size:.8em}#studioLite .muted{color:var(--sub)}#studioLite label.q{display:block;font-size:.84em;color:var(--sub);margin-top:8px}' +
 '#studioLite textarea,#studioLite input[type=text]{width:100%;font-size:.95em;border:1.5px solid var(--line);border-radius:10px;padding:8px 10px;background:var(--card);color:var(--ink);font-family:inherit}#studioLite textarea{min-height:76px}' +
 '#studioLite .sheet-acts2{display:flex;gap:8px;flex-wrap:wrap}' +
 '#studioLiteMod{position:fixed;inset:0;z-index:75;background:rgba(0,0,0,.5);display:flex;align-items:flex-end;justify-content:center}#studioLiteMod .box{background:var(--card);color:var(--ink);width:100%;max-width:760px;max-height:80vh;overflow:auto;border-radius:18px 18px 0 0;padding:16px 18px 28px}' +
 '.studioov{position:fixed;inset:0;z-index:70;background:var(--bg);display:flex;flex-direction:column}.studioov .sohd{display:flex;align-items:center;gap:10px;background:var(--brown,#3b2a1a);color:#f6ead2;padding:8px 12px;padding-top:calc(8px + env(safe-area-inset-top))}.studioov .sohd b{flex:1}.studioov .sohd button{background:none;border:1px solid rgba(255,255,255,.4);color:inherit;border-radius:14px;padding:3px 12px}.studioov iframe{flex:1;border:0;width:100%}';
function css() { if ($('#studiocss')) return; var s = document.createElement('style'); s.id = 'studiocss'; s.textContent = LITECSS; document.head.appendChild(s); }
function chipRow(act, list, cur, attr) { var b = '<div class="chips">'; eachA(list, function (x) { b += '<button class="chip' + (String(cur) === String(x[0]) ? ' on' : '') + '" data-act="' + act + '" data-' + attr + '="' + x[0] + '">' + esc(x[1]) + '</button>'; }); return b + '</div>'; }
function closeLite() { var o = $('#studioLite'); if (o && o.parentNode) o.parentNode.removeChild(o); document.body.style.overflow = ''; var m = $('#studioLiteMod'); if (m && m.parentNode) m.parentNode.removeChild(m); try { if (window.MX && MX.leave) MX.leave(); } catch (e) {} }
function liteBody() {
  var c = studio, tp = [], bd = [], fs = [];
  eachA(CARD_ORDER, function (k) { tp.push([k, T(CARD_TPL[k].n)]); });
  eachA(CARD_BORDERS, function (k) { bd.push([k, T('bd_' + k)]); });
  eachA(CARD_FS, function (f) { fs.push([f[0], T(f[1])]); });
  var h = '<div class="slh"><button id="slX" aria-label="close">✕</button><b>' + esc(T('studioT')) + ' · ' + esc(X3('簡易版', 'Lite')) + '</b></div><div class="sl">' +
    '<div class="cardpv" id="cardPv"></div><div class="xs" id="cardWarn" style="display:none;color:#b3402f;margin:6px 0"></div>' +
    '<div><button class="btn sm gold" data-act="auto">' + esc(T('cardAuto')) + '</button></div>' +
    '<div><button class="btn" data-act="save">' + esc(T('saveImg')) + '</button><button class="btn ghost" data-act="share">' + esc(T('share')) + '</button></div>' +
    '<div class="card"><p class="eyebrow">' + esc(T('cTpl')) + '</p>' + chipRow('tpl', tp, S.card.tpl, 'v') +
    '<p class="eyebrow">' + esc(T('cSize')) + '</p>' + chipRow('size', [['p', T('sz916')], ['t', T('sz45')], ['s', T('szSq')], ['w', T('szWide')]], S.card.size, 'v') +
    '<p class="eyebrow">' + esc(T('cBorder')) + '</p>' + chipRow('border', bd, S.card.border, 'v') +
    '<p class="eyebrow">' + esc(T('cFs')) + '</p>' + chipRow('fs', fs, S.card.fs, 'v') +
    '<p class="eyebrow">' + esc(T('cPhoto')) + '</p><div><button class="btn sm" data-act="photo">' + esc(T('pickPhoto')) + '</button>' + (photoImg ? '<button class="btn sm ghost" data-act="nophoto">' + esc(T('noPhoto')) + '</button>' : '') + '<input type="file" id="cphotoIn" accept="image/*" style="display:none"></div></div>' +
    '<div class="card"><label class="q">' + esc(T('cText')) + '</label><textarea data-c="t">' + esc(c.t) + '</textarea>' +
    '<label class="q">' + esc(T('cRef')) + '</label><input type="text" data-c="ref" value="' + esc(c.ref) + '">' +
    '<label class="q">' + esc(T('cNote')) + '</label><textarea data-c="n" placeholder="' + esc(T('cNotePH')) + '">' + esc(c.n) + '</textarea><div id="mxNote"></div>' +
    '<label class="q">' + esc(T('cTo')) + '</label><input type="text" data-cs="to" value="' + esc(S.card.to) + '" placeholder="' + esc(T('cToPH')) + '">' +
    '<label class="q">' + esc(T('cTop')) + '</label><input type="text" data-cs="top" value="' + esc(S.card.top) + '" placeholder="' + esc(T('fellowshipName')) + '">' +
    '<label class="q">' + esc(T('cSignL')) + '</label><input type="text" data-cs="sign" value="' + esc(S.card.sign) + '" placeholder="' + esc(T('cardBless')) + '"></div><div id="mxBox"></div></div>';
  return h;
}
var cardImg = null, liveT = 0;
function paintLite(keepScroll) {
  var o = $('#studioLite'); if (!o) return;
  var y = o.scrollTop; o.innerHTML = liteBody(); o.scrollTop = keepScroll ? y : 0; renderCard();
  $('#slX').onclick = closeLite;
  $$('[data-act]', o).forEach(function (b) { b.onclick = function () { act(b); }; });
  $$('[data-c],[data-cs]', o).forEach(function (e) { e.oninput = function () { var k = e.getAttribute('data-c'); if (k) studio[k] = e.value; else { S.card[e.getAttribute('data-cs')] = e.value; saveCard(); } clearTimeout(liveT); liveT = setTimeout(renderCard, 250); }; });
  $('#cphotoIn').onchange = function () { var f = this.files && this.files[0]; if (!f) return; var rd = new FileReader(); rd.onload = function () { var im = new Image(); im.onload = function () { photoImg = im; photoBy = ''; paintLite(true); }; im.onerror = function () { toast(T('photoBad')); }; im.src = rd.result; }; rd.readAsDataURL(f); };
  loadMedia();
}
function holdSave() { var m = document.createElement('div'); m.id = 'studioLiteMod'; m.innerHTML = '<div class="box"><b>' + esc(T('holdT')) + '</b><p class="xs muted">' + esc(T('holdS')) + '</p><div style="text-align:center"><img src="' + cardImg + '" style="max-width:100%;max-height:55vh" alt=""></div><div style="text-align:right;margin-top:10px"><button class="btn" id="hsx">' + esc(T('close')) + '</button></div></div>'; document.body.appendChild(m); m.onclick = function (e) { if (e.target === m || e.target.id === 'hsx') m.parentNode.removeChild(m); }; }
function act(b) {
  var a = b.getAttribute('data-act'), v = b.getAttribute('data-v');
  if (a === 'tpl') { S.card.tpl = v; saveCard(); renderCard(); chipSync(b); }
  else if (a === 'size') { S.card.size = v; saveCard(); renderCard(); chipSync(b); }
  else if (a === 'border') { S.card.border = v; saveCard(); renderCard(); chipSync(b); }
  else if (a === 'fs') { S.card.fs = +v; saveCard(); renderCard(); chipSync(b); }
  else if (a === 'auto') { var msg = cardAutoFit(); paintLite(true); toast(msg); }
  else if (a === 'photo') $('#cphotoIn').click();
  else if (a === 'nophoto') { photoImg = null; paintLite(true); }
  else if (a === 'save') { if (!cardImg) return; if (isIOS()) { holdSave(); return; } var bl = cardBlob(cardImg), u = URL.createObjectURL(bl), el = document.createElement('a'); el.href = u; el.download = '321history-card.' + cardExt(); document.body.appendChild(el); el.click(); setTimeout(function () { URL.revokeObjectURL(u); el.parentNode.removeChild(el); }, 1500); }
  else if (a === 'share') { if (!cardImg) return; try { var f = new File([cardBlob(cardImg)], '321history-card.' + cardExt(), { type: cardExt() === 'jpg' ? 'image/jpeg' : 'image/png' }); if (navigator.canShare && navigator.canShare({ files: [f] })) { navigator.share({ files: [f], text: studio.ref || '' }).catch(function () {}); return; } } catch (e) {} if (isIOS()) holdSave(); else act({ getAttribute: function (k) { return k === 'data-act' ? 'save' : null; } }); }
}
function chipSync(b) { $$('[data-act="' + b.getAttribute('data-act') + '"]').forEach(function (x) { x.classList.toggle('on', x === b); }); }
/* ===== media.js：小智寫祝福、配樂、錄音／卡片影片／自拍影片、我的作品（簡易版內才載入）===== */
var mediaState = 0;
function loadMedia() {
  if (window.MX && mediaState === 2) { try { MX.paint(); } catch (e) {} return; }
  if (mediaState === 1) return; mediaState = 1;
  var x = new XMLHttpRequest(); x.open('GET', MEDIA_SRC + '?v=' + (HOST.ver || '1')); x.timeout = 20000;
  x.onload = function () {
    if (x.status !== 200) { mediaState = 0; return; }
    try {
      var SVC = { xz: HOST.svc && HOST.svc.xz, model: HOST.svc && HOST.svc.model };
      var fn = new Function('S', 'studio', 'drawCard', 'CARD_SIZES', 'L', 'isEN', 'isZS', 'toast', '$', '$$', 'trim', 'esc', 'updIdle', 'APPVER', 'SVC', 'T', 'cardSans', 'closeHSheet', 'openHSheet', 'extractReply', 'fmtDate', 'isIOS', 'now', 'pad', 'renderCard', 'stopAll', 'uid', 'BUSY', x.responseText + '\n;return window.MX;');
      var mx = fn(S, studio, drawCard, CARD_SIZES, L, isEN, isZS, toast, $, $$, trim, esc, function () {}, HOST.ver || '1', SVC, T, cardSans, closeHSheet, openHSheet, extractReply, fmtDate, isIOS, now, pad, renderCard, stopAll, uid, false);
      mediaState = 2; if (mx) window.MX = mx; if ($('#mxBox')) MX.paint();
    } catch (e) { mediaState = 0; try { console.error('media.js', e); } catch (_) {} }
  };
  x.onerror = x.ontimeout = function () { mediaState = 0; };
  x.send();
}
/* ===== 開啟 ===== */
function closeEmb() { var ov = document.getElementById('studioOv'); if (ov && ov.parentNode) ov.parentNode.removeChild(ov); document.body.style.overflow = ''; }
function setStudio(c) { studio.t = c.t || ''; studio.ref = c.ref || ''; studio.n = c.n || ''; studio.n0 = c.n || ''; studio.plain = !!c.plain; }
function openLite(c) {
  css(); closeEmb(); closeLite(); setStudio(c);
  var o = document.createElement('div'); o.id = 'studioLite'; document.body.appendChild(o); document.body.style.overflow = 'hidden'; paintLite(false);
}
function open(c) {
  c = c || {};
  if (navigator.onLine === false || c.lite || window.K321_STUDIO_LITE) { openLite(c); return; }
  css(); closeEmb(); closeLite(); setStudio(c);
  try { localStorage.setItem('ib_card_in', JSON.stringify({ ts: +new Date(), item: { t: c.t || '', ref: c.ref || '', n: c.n || '' }, lang: L() === 'zs' ? 'zs' : (L() === 'en' ? 'en' : 'zh') })); } catch (e) {}
  var ov = document.createElement('div'); ov.id = 'studioOv'; ov.className = 'studioov';
  ov.innerHTML = '<div class="sohd"><button id="soX" aria-label="close">✕</button><b>' + esc(T('studioT')) + '</b><button id="soLite">' + esc(X3('簡易版', 'Lite')) + '</button></div>' +
    '<iframe id="studioFr" name="k321studio" src="' + STUDIO_URL + '" allow="camera *; microphone *; autoplay *; clipboard-read *; clipboard-write *; display-capture *; fullscreen *"></iframe>';
  document.body.appendChild(ov); document.body.style.overflow = 'hidden';
  $('#soX').onclick = closeEmb;
  $('#soLite').onclick = function () { closeEmb(); openLite(c); };
}
window.addEventListener('message', function (e) { var d = e.data; if (d && d.k321 === 'studioClose') closeEmb(); });
window.H321STUDIO = {
  init: function (o) { for (var k in o) HOST[k] = o[k]; },
  open: open, openLite: openLite, close: function () { closeEmb(); closeLite(); },
  busy: function () { try { return !!($('#studioOv') || $('#studioLite') || (window.MX && MX.busy && MX.busy())); } catch (e) { return false; } },
  draw: function (c, W, H) { var cv = document.createElement('canvas'); setStudio(c); drawCard(cv, studio, W, H); return cv; },
  state: function () { return { S: S, studio: studio, overflow: cardOverflow }; },
  autoFit: cardAutoFit, setPhoto: function (im) { photoImg = im; }
};
})();
