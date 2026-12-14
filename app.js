// Правило дня
const rules = [
  'Подача — из-за края стола, мяч подбрасывают вверх, а не крутят в руке.',
  'Партия до 11 очков, но выиграть можно только с разницей в два.',
  'При счёте 10:10 подача меняется после каждого очка.',
  'Мяч, задевший сетку при подаче и попавший на стол соперника, — переподача.',
  'Свободной рукой опираться на стол нельзя.',
];

let current = -1;

const nextBtn = document.getElementById('next-rule');
if (nextBtn) {
  nextBtn.addEventListener('click', () => {
    let i = current;
    while (i === current) i = Math.floor(Math.random() * rules.length);
    current = i;
    document.getElementById('rule').textContent = rules[i];
  });
}