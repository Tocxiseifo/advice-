let btn = document.querySelector('.btnn');
let divText = document.querySelector('.text-div');
let current = 0;
let advices = []; // هنا هنخزن البيانات من JSON

// جلب البيانات من JSON
let jsonFile = new XMLHttpRequest();
jsonFile.onload = function () {
  advices = JSON.parse(this.responseText);

  // في الأول نعرض أول عنصر
  if (advices.length > 0) {
    let h2 = document.createElement('h2');
    h2.classList.add('active');
    h2.textContent = advices[0];
    divText.appendChild(h2);
  }

  // زرار التنقل بين النصائح
  btn.addEventListener('click', () => {
    // هات كل الـ h2 اللي جوه text-div
    let items = divText.querySelectorAll('h2');

    // اخفي الحالي
    items[current].classList.remove('active');
    items[current].style.display = "none";

    // حدّد العنصر الجديد
    current = (current + 1) % advices.length;

    // لو العنصر الجديد مش معمول قبل كده نعمله
    if (!items[current]) {
      let h2 = document.createElement('h2');
      h2.textContent = advices[current];
      divText.appendChild(h2);
      items = divText.querySelectorAll('h2'); // تحديث القائمة
    }

    // اظهر العنصر الجديد
    items[current].classList.add('active');
    items[current].style.display = "block";
  });
};
jsonFile.open('GET', 'advice.json', true);
jsonFile.send();
