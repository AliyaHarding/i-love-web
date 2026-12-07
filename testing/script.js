const filter = document.querySelector('.mobile-filter');
const filterList = document.getElementById('categories');

let filterToggle = function(){
    filterList.classList.toggle('show')
}

filter.addEventListener('click', filterToggle);