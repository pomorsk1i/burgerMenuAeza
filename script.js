const btn = document.getElementById('burgerMenu');
const ul = document.getElementById('ul');

    btn.addEventListener('click', function() {
        btn.classList.add('animated')
        setTimeout(() => {
        btn.classList.remove('animated');
        }, 500);

        ul.classList.toggle('hidden');
    });