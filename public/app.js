const images = ['project1.jpg', 'project2.jpg', 'project3.jpg'];
const targetImage = document.querySelector('.project-image img');
let i = 0;

targetImage.addEventListener('click', () => {

    targetImage.style.opacity = '0';

    setTimeout(() => {

        i++;

        if (i === images.length) {
            i = 0;
        }

        targetImage.src = 'images/' + images[i];

        targetImage.style.opacity = '1';

    }, 200);

});