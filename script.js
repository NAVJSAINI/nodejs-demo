const words = ['donut', 'muffin', 'papi'];
const wordsList = document.getElementById('words-list');

words.forEach(word => {
    const li = document.createElement('li');
    li.textContent = word;
    wordsList.appendChild(li);
});
