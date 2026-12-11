const menuBtn = document.querySelector('.menu-btn');
const menu = document.querySelector('.right');
const links = document.querySelectorAll('.right a');
const pages = document.querySelectorAll('.page');

function setMenu(isOpen)
{
    menu.classList.toggle('open', isOpen);
    menuBtn.classList.toggle('open', isOpen);
    menuBtn.setAttribute('aria-expanded', isOpen);
}

// ek time par sirf ek section dikhao
function showPage()
{
    const hash = location.hash.slice(1);
    const names = Array.from(pages, page => page.id);
    const current = names.includes(hash) ? hash : 'privacy'; // default

    pages.forEach(page => page.classList.toggle('active', page.id === current));
    links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + current));
    window.scrollTo(0, 0);
}

window.addEventListener('hashchange', showPage);
showPage();

//button click : menu open / close
menuBtn.addEventListener('click', () =>
{
    setMenu(!menu.classList.contains('open'));
});

// link click ya bahar click : menu closed
document.addEventListener('click', (e) =>
{
    const clickedLink = e.target.closest('.right a');
    const clickedOutside = !e.target.closest('.right, .menu-btn');
    if (clickedLink || clickedOutside) setMenu(false);
});