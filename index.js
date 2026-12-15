const routes = ['home', 'about', 'projects', 'software', 'contact'];

function showPage(index, updateHash = true) {
  if (index < 0 || index >= routes.length) index = 0;

  //handle page flipping logic
  const pages = document.querySelectorAll('.page');
  pages.forEach((page, i) => {
    page.classList.remove('active', 'exit');
    if (i === index) {
      page.classList.add('active');
    } else if (page.dataset.prevActive === "true") {
      page.classList.add('exit');
    }
    page.dataset.prevActive = (i === index);
  });

  //handle button border logic
  const buttons = document.querySelectorAll('nav button');
  buttons.forEach((btn, i) => {
    if (i === index) {
      btn.classList.add('active-btn');
    } else {
      btn.classList.remove('active-btn');
    }
  });

  if (updateHash) {
    const hash = '#' + routes[index];
    if (location.hash !== hash) {
      history.pushState(null, '', hash);
    }
  }

  window.scrollTo(0, 0);
}

function pageFromHash() {
  const name = (location.hash || '').replace('#', '').toLowerCase();
  const idx = routes.indexOf(name);
  return idx === -1 ? 0 : idx;
}

window.addEventListener('hashchange', () => {
  showPage(pageFromHash(), false);
});

window.addEventListener('popstate', () => {
  showPage(pageFromHash(), false);
});

//set the active page on load (from URL hash, defaulting to home)
document.addEventListener('DOMContentLoaded', () => {
  showPage(pageFromHash(), false);
});

//prevent browser anchor-scroll from landing mid-page on hash URLs
window.addEventListener('load', () => {
  window.scrollTo(0, 0);
});
