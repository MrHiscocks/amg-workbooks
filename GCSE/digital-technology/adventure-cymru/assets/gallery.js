const chooser = document.querySelector('#page-chooser');
const options = [...chooser.querySelectorAll('input')];
const examples = [...document.querySelectorAll('[data-example]')];
const pages = {
    welcome: { folder: '', name: 'Welcome' },
    'outdoor-pursuits': { folder: 'outdoor-pursuits/', name: 'Outdoor Pursuits' },
    'wilderness-awareness': { folder: 'wilderness-awareness/', name: 'Wilderness Awareness' },
};

function choosePage(option) {
    const page = pages[option.value];
    option.checked = true;
    for (const link of examples) {
        link.href = `examples/${link.dataset.example}/${page.folder}index.html`;
        link.querySelector('span').textContent = page.name;
        link.setAttribute('aria-label', `Open ${page.name} in ${link.closest('article').querySelector('h3').textContent}`);
    }
}

const requestedPage = new URLSearchParams(window.location.search).get('page');
choosePage(options.find(option => option.value === requestedPage) || options[0]);
chooser.addEventListener('change', event => choosePage(event.target));
chooser.hidden = false;
