let currentIndex = 0;
const images = document.querySelectorAll('.carousel-slide img');
const totalImages = images.length;

function showNextImage() {
    currentIndex = (currentIndex + 1) % totalImages;
    const newTransformValue = -100 * currentIndex + '%';
    document.querySelector('.carousel-slide').style.transform = `translateX(${newTransformValue})`;
}

function showPreviousImage() {
    currentIndex = (currentIndex - 1 + totalImages) % totalImages;
    const newTransformValue = -100 * currentIndex + '%';
    document.querySelector('.carousel-slide').style.transform = `translateX(${newTransformValue})`;
}
setInterval(showNextImage, 3000);

document.querySelector('#carousel').addEventListener('click', showNextImage);