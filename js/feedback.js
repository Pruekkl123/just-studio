// ส่งคำติชมเข้าแชท LINE OA โดยเติมข้อความให้ ผู้ใช้กดส่งในแอป LINE เอง
(() => {
  'use strict';
  const LINE_OA = '@985diaue';
  const $ = id => document.getElementById(id);

  $('feedbackForm').addEventListener('submit', e => {
    e.preventDefault();
    const name = $('fname').value.trim(), msg = $('fmsg').value.trim();
    if (!msg) { $('fmsg').value = ''; $('fmsg').reportValidity(); return; }
    const text = 'คำติชมถึง Just Studio\n' + (name ? 'จาก: ' + name + '\n' : '') + '\n' + msg;
    const a = document.createElement('a');
    a.href = 'https://line.me/R/oaMessage/' + encodeURIComponent(LINE_OA) + '/?' + encodeURIComponent(text);
    a.target = '_blank';
    a.rel = 'noopener';
    a.click();
    $('formSuccess').style.display = 'block';
  });
  $('year').textContent = new Date().getFullYear();
})();
