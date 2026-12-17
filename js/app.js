// حاسبة توفير الطاقة
function calculate() {
  const bill = parseFloat(document.getElementById('bill').value) || 0;
  let savingRate = 0;
  let cost = 0;

  if (document.getElementById('lights').checked) { savingRate += 0.12; cost += 6000; }
  if (document.getElementById('ac').checked)     { savingRate += 0.18; cost += 9000; }
  if (document.getElementById('solar').checked)  { savingRate += 0.35; cost += 90000; }

  const yearlySaving = bill * 12 * savingRate;
  const payback = yearlySaving > 0 ? (cost / yearlySaving).toFixed(1) : '-';

  const box = document.getElementById('result');
  box.style.display = 'block';
  box.innerHTML =
    '<div class="big">' + Math.round(yearlySaving).toLocaleString('ar-SA') + ' ريال</div>' +
    'التوفير السنوي المتوقع<br>' +
    'تكلفة التنفيذ: ' + cost.toLocaleString('ar-SA') + ' ريال<br>' +
    'ترجع التكلفة خلال: <b>' + payback + ' سنة</b>';
}
