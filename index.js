// DOM manipulation
const gallery = document.querySelector('.gallery');
const firstRow = document.querySelector('.fR');
const secondRow = document.querySelector('.sR')
const thirdRow = document.querySelector('.tR');
const btn = document.querySelector('.btn');
const text = document.querySelector('.text');

let data;

function wait (ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function getData () {
    btn.disabled = true;
    text.textContent = 'Loading...';
    text.classList.add('typewriter');
    const response = await fetch('https://picsum.photos/v2/list?page=1&limit=9');
    data = await response.json();
    // loading
    await wait (5000);
    text.textContent = '';
    text.classList.remove('typewriter');
    for (let i = 0; i < 3; i++) {
        const img = document.createElement('img');
        firstRow.appendChild(img);
        img.src = data[i].download_url;
    }
    for (let i = 3; i < 6; i++) {
        const img = document.createElement('img');
        secondRow.appendChild(img);
        img.src = data[i].download_url;
    }
    for (let i = 6; i < 9; i++) {
        const img = document.createElement('img');
        thirdRow.appendChild(img);
        img.src = data[i].download_url;
    }
}
