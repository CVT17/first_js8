
document.getElementById('btn1').onclick = function() {
    const element = document.querySelector('.element');
    if (element) {
        element.style.width = '200px';
        element.style.height = '150px';
        element.style.backgroundColor = 'lightblue'; 
    }
};


document.getElementById('btnAddClasses').onclick = function() {
    const target = document.getElementById('targetElement');
    if (target) {
        target.classList.add('extra-style', 'highlight', 'shadow-effect');
        console.log('Классы добавлены:', target.className);
    }
};


document.getElementById('btnRemoveClass').onclick = function() {
    const target = document.getElementById('targetElement');
    if (target) {
        target.classList.remove('highlight');
        console.log('Класс highlight удален. Текущие классы:', target.className);
    }
};