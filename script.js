const galleryItems = [
  {
    preview:
      'https://cdn.pixabay.com/photo/2019/05/14/16/43/himilayan-blue-poppy-4202825__340.jpg',
    original:
      'https://cdn.pixabay.com/photo/2019/05/14/16/43/himilayan-blue-poppy-4202825_1280.jpg',
    description: 'Hokkaido Flower',
  },
  {
    preview:
      'https://cdn.pixabay.com/photo/2019/05/14/22/05/container-4203677__340.jpg',
    original:
      'https://cdn.pixabay.com/photo/2019/05/14/22/05/container-4203677_1280.jpg',
    description: 'Container Haulage Freight',
  },
  {
    preview:
      'https://cdn.pixabay.com/photo/2019/05/16/09/47/beach-4206785__340.jpg',
    original:
      'https://cdn.pixabay.com/photo/2019/05/16/09/47/beach-4206785_1280.jpg',
    description: 'Aerial Beach View',
  },
  {
    preview:
      'https://cdn.pixabay.com/photo/2016/11/18/16/19/flowers-1835619__340.jpg',
    original:
      'https://cdn.pixabay.com/photo/2016/11/18/16/19/flowers-1835619_1280.jpg',
    description: 'Flower Blooms',
  },
  {
    preview:
      'https://cdn.pixabay.com/photo/2018/09/13/10/36/mountains-3674334__340.jpg',
    original:
      'https://cdn.pixabay.com/photo/2018/09/13/10/36/mountains-3674334_1280.jpg',
    description: 'Alpine Mountains',
  },
  {
    preview:
      'https://cdn.pixabay.com/photo/2019/05/16/23/04/landscape-4208571__340.jpg',
    original:
      'https://cdn.pixabay.com/photo/2019/05/16/23/04/landscape-4208571_1280.jpg',
    description: 'Mountain Lake Sailing',
  },
  {
    preview:
      'https://cdn.pixabay.com/photo/2019/05/17/09/27/the-alps-4209272__340.jpg',
    original:
      'https://cdn.pixabay.com/photo/2019/05/17/09/27/the-alps-4209272_1280.jpg',
    description: 'Alpine Spring Meadows',
  },
  {
    preview:
      'https://cdn.pixabay.com/photo/2019/05/16/21/10/landscape-4208255__340.jpg',
    original:
      'https://cdn.pixabay.com/photo/2019/05/16/21/10/landscape-4208255_1280.jpg',
    description: 'Nature Landscape',
  },
  {
    preview:
      'https://cdn.pixabay.com/photo/2019/05/17/04/35/lighthouse-4208843__340.jpg',
    original:
      'https://cdn.pixabay.com/photo/2019/05/17/04/35/lighthouse-4208843_1280.jpg',
    description: 'Lighthouse Coast Sea',
  },
];



const imageList = document.querySelector('.image__list');

const overlay = document.querySelector('.overlay');
const overlayImage = document.querySelector('.overlay__image');
const overlayButton = document.querySelector('.overlay__button');

let currentOverlayImage = -1;

overlay.style.display = 'none';
overlay.style.position = 'absolute';
overlay.style.top = '0';
overlay.style.left = '0';
overlay.style.width = '100%';
overlay.style.height = '100%';
overlay.style.backgroundColor = 'rgba(0, 0, 0, 0.3)';

overlayImage.style.position = 'absolute';
overlayImage.style.top = '14.5%';
overlayImage.style.left = '14.5%';
overlayImage.style.width = '70%';
overlayImage.style.height = '70%';
overlayImage.style.padding = '0.5%';
overlayImage.style.backgroundColor = 'rgb(230, 230, 230)';
overlayImage.style.borderRadius = '2%';

overlayButton.style.position = 'absolute';
overlayButton.style.fontSize = '32px';
overlayButton.style.lineHeight = '1';
overlayButton.style.top = '5%';
overlayButton.style.left = '93%';
overlayButton.style.width = '40px';
overlayButton.style.height = '40px';
overlayButton.style.backgroundColor = 'rgb(230, 230, 230)';
overlayButton.style.borderRadius = '50%';


for (let i = 0; i < galleryItems.length; i++) {
    const imageObject = galleryItems[i];
    const li_i = document.createElement('li');
    const a_i = document.createElement('a');
    const img_i = document.createElement('img');
    li_i.classList.add('image__item');
    a_i.classList.add('image__link');
    img_i.classList.add('image__image');

    // a_i.setAttribute('href', imageObject.original);

    a_i.addEventListener('click', () => {
        currentOverlayImage = i;

        overlay.style.display = 'block';
        overlayImage.setAttribute('src', imageObject.original);
        overlayImage.setAttribute('data-source', imageObject.original);
        overlayImage.setAttribute('alt', imageObject.description);
    })

    img_i.setAttribute('src', imageObject.preview);
    img_i.setAttribute('data-source', imageObject.original);
    img_i.setAttribute('alt', imageObject.description);

    a_i.appendChild(img_i);
    li_i.appendChild(a_i);
    imageList.appendChild(li_i);
}

overlayButton.addEventListener('click', () => {
    overlay.style.display = (overlay.style.display === 'none') ? 'block' :'none';
});

addEventListener('keydown', (ev) => {
    console.log(ev.key);
    if (overlay.style.display !== 'none') {
        if (ev.key === 'Escape') {
            overlay.style.display = 'none';
        }
        else if (ev.key === 'ArrowLeft') {
            currentOverlayImage = Math.max(0, currentOverlayImage - 1);
            newImageObject = galleryItems[currentOverlayImage];
            overlayImage.setAttribute('src', newImageObject.original);
            overlayImage.setAttribute('data-source', newImageObject.original);
            overlayImage.setAttribute('alt', newImageObject.description);
        }
        else if (ev.key === 'ArrowRight') {
            currentOverlayImage = Math.min(galleryItems.length - 1, currentOverlayImage + 1);
            newImageObject = galleryItems[currentOverlayImage];
            overlayImage.setAttribute('src', newImageObject.original);
            overlayImage.setAttribute('data-source', newImageObject.original);
            overlayImage.setAttribute('alt', newImageObject.description);
        }
    }
});