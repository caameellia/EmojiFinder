let emojis = [];

const search = document.querySelector('#search');
const results = document.querySelector('#results');

function showEmojis(items) {
    results.innerHTML = '';
    if (items.length === 0) {
        results.innerHTML = '<p class="empty">No emoji found</p>';
        return;
    }
    for (const item of items) {
        const card = document.createElement('article');
        card.className = 'card';
        card.innerHTML = '<div class="emoji"></div><h2></h2><p></p>';
        card.querySelector('.emoji').textContent = item.emoji;
        card.querySelector('h2').textContent = item.title;
        card.querySelector('p').textContent = item.keywords;
        results.appendChild(card);
    }
}

search.addEventListener('input', function () {
    const words = search.value.toLowerCase().trim().split(/\s+/);
    const found = emojis.filter(function (item) {
        const text = `${item.emoji} ${item.title} ${item.keywords}`.toLowerCase();
        return words.every(word => text.includes(word));
    });
    showEmojis(found);
});

fetch('emojis.json')
    .then(response => {
        if (!response.ok) throw new Error('Could not load emoji database');
        return response.json();
    })
    .then(data => {
        emojis = data;
        search.dispatchEvent(new Event('input'));
    })
    .catch(() => {
        results.textContent = 'Could not load emojis.json. Open the page using a local server.';
    });
