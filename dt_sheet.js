/* D&T Academy – gửi kết quả bài Pre-A1 về Góc giáo viên (Google Sheet) */
(function () {
  var URL = 'https://script.google.com/macros/s/AKfycbwNvUxqawuF1CsfCmNbACWGQy-cuUydZNQ4qQz70BrIPYUd4SQze2BSPh7cvCx963k3/exec';
  var KEY = 'dtpa-kndFF_DfE1Toe6Fa', NAME_KEY = 'dt_student_name';
  function getName() { try { return (localStorage.getItem(NAME_KEY) || '').trim(); } catch (e) { return ''; } }
  function setName(n) { try { localStorage.setItem(NAME_KEY, n.trim()); } catch (e) {} }
  var pending = [];
  function post(o, beacon) {
    var body = JSON.stringify(o);
    try {
      if (beacon && navigator.sendBeacon && navigator.sendBeacon(URL, new Blob([body], { type: 'text/plain;charset=utf-8' }))) return;
      fetch(URL, { method: 'POST', mode: 'no-cors', keepalive: true, headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: body });
    } catch (e) {}
  }
  function bar() {
    if (getName() || document.getElementById('dtsName')) return;
    var b = document.createElement('div'); b.id = 'dtsName';
    b.style.cssText = 'position:fixed;left:8px;right:8px;bottom:8px;z-index:9999;background:#fff;border:2px solid #F5B700;border-radius:14px;padding:10px 12px;box-shadow:0 4px 16px rgba(0,0,0,.15);display:flex;gap:8px;align-items:center;flex-wrap:wrap;font:600 15px system-ui,sans-serif;color:#222';
    b.innerHTML = '<span style="flex:1 1 180px">Nhập tên con để cô xem kết quả:</span><input id="dtsIn" placeholder="Họ và tên con" style="flex:1 1 160px;font:inherit;padding:8px;border:1px solid #ccc;border-radius:10px;min-height:40px"><button id="dtsOk" style="font:inherit;padding:8px 14px;border:0;border-radius:10px;background:#F5B700;color:#222;min-height:40px;cursor:pointer">Lưu</button>';
    document.body.appendChild(b);
    var save = function () { var v = document.getElementById('dtsIn').value.trim(); if (!v) return; setName(v); b.remove(); var q = pending; pending = []; q.forEach(function (o) { o.name = v; post(o); }); };
    document.getElementById('dtsOk').onclick = save;
    document.getElementById('dtsIn').onkeydown = function (e) { if (e.key === 'Enter') save(); };
  }
  var att = {};
  try { att = JSON.parse(localStorage.getItem('dts_att') || '{}') || {}; } catch (e) {}
  window.DTS = {
    report: function (web, act, score, total, unit, beacon) {
      var activity = (web + ' – ' + act).slice(0, 90);
      att[activity] = (att[activity] || 0) + 1; try { localStorage.setItem('dts_att', JSON.stringify(att)); } catch (e) {}
      var o = { key: KEY, lop: 'Pre-A1', name: getName(), unit: unit, activity: activity, score: Math.max(0, score | 0), total: Math.max(1, total | 0), attempt: att[activity], text: web, time: new Date().toISOString() };
      if (!o.name) { o.name = '(chưa nhập tên)'; if (!beacon) { pending.push(o); bar(); return; } }
      post(o, beacon);
    },
    askName: bar
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bar); else bar();
})();
