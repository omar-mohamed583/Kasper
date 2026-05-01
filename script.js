const navigationBtns = document.querySelectorAll('nav ul li');
const toggleNav = document.querySelector('.toggle-menu');
const nav = toggleNav.nextElementSibling;

toggleNav.addEventListener('click' , () => {
  if (!nav.classList.contains('active-menu')) {
    nav.classList.toggle('active-menu');
    nav.style.opacity = '1';
    nav.style.translate = '0 0';
    nav.style.visibility = 'visible';
    nav.style.pointerEvents = 'all';
  } else {
    nav.classList.toggle('active-menu');
    nav.style.opacity = '0';
    nav.style.translate = '0 1rem';
    nav.style.visibility = 'hidden';
    nav.style.pointerEvents = 'none';
  }
});

navigationBtns.forEach(btn => {
  btn.addEventListener('click' , () => {
    navigationBtns.forEach(navBtn => navBtn.classList.contains('active') ? navBtn.classList.remove('active') : false)

    btn.classList.toggle('active');
  });
});



const portfolioContainer = document.querySelector('.portfolio .container');
const portfolioBoxes = portfolioContainer.querySelectorAll('.box');
const shuffle = document.querySelector('.portfolio .shuffle');

shuffle.addEventListener('click', e => {
  const { sortType } = e.target.dataset;
  e.target.classList.contains('active') ? true : e.target.classList.add('active');
  shuffle.querySelector('.active').classList.remove('active')

  if (sortType === 'all') {
    portfolioBoxes.forEach(box => box.style.display = 'grid');
  } else {
    portfolioBoxes.forEach(box => box.style.display = 'none');
    portfolioBoxes.forEach(box => box.dataset.type === sortType ? box.style.display = 'grid' : false);
  }
});

