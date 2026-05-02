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
  shuffle.querySelector('.active').classList.remove('active')
  e.target.classList.contains('active') ? true : e.target.classList.add('active');

  if (sortType === 'all') {
    portfolioBoxes.forEach(box => box.style.display = 'grid');
  } else {
    portfolioBoxes.forEach(box => box.style.display = 'none');
    portfolioBoxes.forEach(box => box.dataset.type === sortType ? box.style.display = 'grid' : false);
  }
});

const landingSect = document.querySelector('.landing');

landingSect.addEventListener('click', e => {
  const activeDiv = document.querySelector('.text.active') ?? document.querySelector('.text.middle');
  const previousDiv = activeDiv.previousElementSibling ?? document.querySelector('.text.right');
  const nextDiv = activeDiv.nextElementSibling ?? document.querySelector('.text.left');
  
  if (e.target.classList.contains('after')) {

    activeDiv.after(nextDiv, previousDiv);
    // order Now:  activeDiv   nextDiv   previousDiv

    const afterImg = nextDiv.querySelector('img');
    const thisImg = activeDiv.querySelector('img');
    requestAnimationFrame(() => {
      thisImg.style.filter = 'brightness(10%)';
      afterImg.style.filter = 'brightness(20%)';
      activeDiv.classList.add('disappear');
    });

    setTimeout(() => {
      activeDiv.classList.remove('active','disappear');
      nextDiv.classList.add('active');
      thisImg.style.filter = 'brightness(45%)';
      afterImg.style.filter = 'brightness(45%)'
    }, 380);

  } else if ( e.target.classList.contains('before')) {

    nextDiv.after(previousDiv, activeDiv);
    // order Now: nextDiv  previousDiv  activeDiv

    const beforeImg = previousDiv.querySelector('img');
    const thisImg = activeDiv.querySelector('img');
    requestAnimationFrame(() => {
      thisImg.style.filter = 'brightness(10%)';
      beforeImg.style.filter = 'brightness(20%)';
      activeDiv.classList.add('disappear');
    });

    setTimeout(() => {
      activeDiv.classList.remove('active','disappear');
      previousDiv.classList.add('active');
      thisImg.style.filter = 'brightness(45%)';
      beforeImg.style.filter = 'brightness(45%)';
    }, 380);

  } else if ( e.target.classList.contains('before-bull') && !activeDiv.classList.contains('left')) {


    const activeBullet = document.querySelector('.bul .active');
    const leftDiv = document.querySelector('.text.left');
    const leftImg = leftDiv.querySelector('img');
    const thisImg = activeDiv.querySelector('img');
    requestAnimationFrame(() => {
      activeBullet.classList.remove('active');
      e.target.classList.add('active');
      thisImg.style.filter = 'brightness(10%)';
      leftImg.style.filter = 'brightness(20%)';
      activeDiv.classList.add('disappear');
    });

    setTimeout(() => {
      activeDiv.classList.remove('active','disappear');
      leftDiv.classList.add('active');
      thisImg.style.filter = 'brightness(45%)';
      leftImg.style.filter = 'brightness(45%)';
    }, 380);

  } else if ( e.target.classList.contains('middle-bull') && !activeDiv.classList.contains('middle')) {

    const activeBullet = document.querySelector('.bul .active');
    const middleDiv = document.querySelector('.text.middle');
    const middleImg = middleDiv.querySelector('img');
    const thisImg = activeDiv.querySelector('img');
    requestAnimationFrame(() => {
      activeBullet.classList.remove('active');
      e.target.classList.add('active');
      thisImg.style.filter = 'brightness(10%)';
      middleImg.style.filter = 'brightness(20%)';
      activeDiv.classList.add('disappear');
    });

    setTimeout(() => {
      activeDiv.classList.remove('active','disappear');
      middleDiv.classList.add('active');
      thisImg.style.filter = 'brightness(45%)';
      middleImg.style.filter = 'brightness(45%)';
    }, 380);

  } else if ( e.target.classList.contains('after-bull') && !activeDiv.classList.contains('right')) {

    const activeBullet = document.querySelector('.bul .active');
    const rightDiv = document.querySelector('.text.right');
    const rightImg = rightDiv.querySelector('img');
    const thisImg = activeDiv.querySelector('img');
    requestAnimationFrame(() => {
      activeBullet.classList.remove('active');
      e.target.classList.add('active');
      thisImg.style.filter = 'brightness(10%)';
      rightImg.style.filter = 'brightness(20%)';
      activeDiv.classList.add('disappear');
    });

    setTimeout(() => {
      activeDiv.classList.remove('active','disappear');
      rightDiv.classList.add('active');
      thisImg.style.filter = 'brightness(45%)';
      rightImg.style.filter = 'brightness(45%)';
    }, 380);
  } 
});
