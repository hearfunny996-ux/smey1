// ===================================
// ផ្នែកទី ០៖ បញ្ជី​រូបភាព និង កាលបរិច្ឆេទ
// ===================================

// (!!!) កំណត់ថ្ងៃចាប់ផ្តើមស្នេហារបស់អ្នក: ថ្ងៃទី 8 ខែ សីហា ឆ្នាំ 2024
const START_DATE = new Date('2024-08-08T00:00:00'); 

// បញ្ជីរូបភាពរបស់អ្នក (JavaScript នឹងបង្កើត HTML ឲ្យអ្នក)
const imageData = [
    { file: "image1.jpg", caption: "Our First Memory" },
    { file: "image2.jpg", caption: "Memory 2" },
    { file: "image3.jpg", caption: "Our Favorite Trip" },
    { file: "image4.jpg", caption: "Happy Day" },
    { file: "image5.jpg", caption: "Memory 5" },
    { file: "image6.jpg", caption: "Memory 6" },
    { file: "image7.jpg", caption: "Memory 7" },
    { file: "image8.jpg", caption: "Memory 8" },
    { file: "image9.jpg", caption: "Memory 9" },
    { file: "image10.jpg", caption: "Memory 10" },
    { file: "image11.jpg", caption: "Memory 11" },
    { file: "image12.jpg", caption: "Memory 12" },
    { file: "image13.jpg", caption: "Memory 13" },
    { file: "image14.jpg", caption: "Memory 14" },
    { file: "image15.jpg", caption: "Memory 15" },
    { file: "image16.jpg", caption: "Sweet Moment" }
];


// ===================================
// ផ្នែកទី ១៖ Slideshow & Gallery Logic
// ===================================

let slideIndex = 1;

function plusSlides(n) {
  showSlides(slideIndex += n);
}

function currentSlide(n) {
  showSlides(slideIndex = n);
}

function showSlides(n) {
  let slides = document.getElementsByClassName("slide");
  let thumbnails = document.getElementsByClassName("thumb"); 
  
  if (slides.length === 0) return; 

  if (n > slides.length) { slideIndex = 1 }
  if (n < 1) { slideIndex = slides.length }

  let currentSlide = document.querySelector('.slide[style*="display: block"]');
  
  // ដំណើរការ Animation ចាស់ចេញ
  if (currentSlide) {
      currentSlide.style.animation = 'slideOut 0.4s forwards'; 
      setTimeout(() => {
          currentSlide.style.display = 'none';
          currentSlide.style.animation = '';
      }, 350); 
  }
  
  for (let i = 0; i < slides.length; i++) { slides[i].style.display = "none"; }
  for (let i = 0; i < thumbnails.length; i++) { thumbnails[i].className = thumbnails[i].className.replace(" active", ""); }
  
  // បង្ហាញ Slide ថ្មី ហើយបន្ថែម Animation ថ្មីចូល
  let newSlide = slides[slideIndex-1];
  newSlide.style.display = "block";
  newSlide.style.animation = 'slideIn 0.6s ease-out forwards'; 
  
  thumbnails[slideIndex-1].className += " active";
  
  // រំកិលទៅរូបភាពធំដោយរលូន
  const slideshowTop = document.getElementById('slideshow').offsetTop;
  window.scrollTo({
      top: slideshowTop - 20, 
      behavior: 'smooth'
  });
}


// ===================================
// ផ្នែកទី ២៖ Like Button Logic
// ===================================

const LIKES_KEY = 'ourLoveStoryLikes';
function getLikes() { return JSON.parse(localStorage.getItem(LIKES_KEY)) || {}; }
function saveLikes(likesData) { localStorage.setItem(LIKES_KEY, JSON.stringify(likesData)); }

function toggleLike(likeButton, imageId) {
    let likesData = getLikes();
    const isLiked = likesData[imageId] === true;

    if (isLiked) {
        likesData[imageId] = false;
        likeButton.classList.remove('liked');
        likeButton.textContent = '♡';
    } else {
        likesData[imageId] = true;
        likeButton.classList.add('liked');
        likeButton.textContent = '❤';
    }
    saveLikes(likesData);
}


// ===================================
// ផ្នែកទី ៣៖ Days Counter Logic
// ===================================

function updateCounter() {
    const now = new Date();
    const diff = now - START_DATE;

    let seconds = Math.floor(diff / 1000);
    let minutes = Math.floor(seconds / 60);
    let hours = Math.floor(minutes / 60);
    let days = Math.floor(hours / 24);
    
    seconds %= 60;
    minutes %= 60;
    hours %= 24;

    const counterElement = document.getElementById('date-counter');
    if (counterElement) {
        counterElement.innerHTML = `
            <p>We've been together for:</p>
            <span>${days}<span class="label">Days</span></span>
            <span>${hours}<span class="label">Hours</span></span>
            <span>${minutes}<span class="label">Minutes</span></span>
            <span>${seconds}<span class="label">Seconds</span></span>
        `;
    }
}


// ===================================
// ផ្នែកទី ៤៖ Dark Mode Logic
// ===================================

const THEME_KEY = 'userTheme';

function initializeTheme() {
    const savedTheme = localStorage.getItem(THEME_KEY);
    const body = document.body;
    const toggleButton = document.getElementById('theme-icon');
    
    if (savedTheme) {
        body.setAttribute('data-theme', savedTheme);
        if (toggleButton) toggleButton.textContent = savedTheme === 'dark' ? '🌙' : '☀️';
        return;
    }
    
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
        body.setAttribute('data-theme', 'dark');
        if (toggleButton) toggleButton.textContent = '🌙';
    } else {
        if (toggleButton) toggleButton.textContent = '☀️';
    }
}

function toggleTheme() {
    const body = document.body;
    const currentTheme = body.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    body.setAttribute('data-theme', newTheme);
    localStorage.setItem(THEME_KEY, newTheme); 
    
    const toggleButton = document.getElementById('theme-icon');
    if (toggleButton) toggleButton.textContent = newTheme === 'dark' ? '🌙' : '☀️';
}


// ===================================
// ផ្នែកទី ៥៖ Heart Rainfall Generator
// ===================================

function createHeartRain() {
    const container = document.querySelector('.rain-hearts-container');
    const heartCount = 30; // ចំនួនបេះដូងសរុប

    for (let i = 0; i < heartCount; i++) {
        const heart = document.createElement('div');
        heart.className = 'heart-rain';
        
        const size = Math.random() * 10 + 10; 
        heart.style.width = `${size}px`;
        heart.style.height = `${size}px`;
        heart.style.left = `${Math.random() * 100}vw`; 
        heart.style.animationDuration = `${Math.random() * 8 + 6}s`; 
        heart.style.animationDelay = `-${Math.random() * 10}s`; 

        container.appendChild(heart);
    }
}


// ===================================
// ផ្នែកទី ៦៖ Initialization និង Swipe Logic
// ===================================

document.addEventListener('DOMContentLoaded', function() {
    
    // 1. បង្កើត Slides និង Thumbnails ទាំងអស់
    const slidesContainer = document.getElementById('slides-go-here');
    const thumbContainer = document.getElementById('thumbnails-go-here');
    const likesData = getLikes();

    imageData.forEach((image, index) => {
        const imageId = index + 1;
        const imagePath = `images/${image.file}`;

        const isLiked = likesData[imageId] === true;
        const likeIcon = isLiked ? '❤' : '♡';
        const likedClass = isLiked ? ' liked' : '';

        const slideDiv = document.createElement('div');
        slideDiv.className = 'slide fade';
        slideDiv.innerHTML = `
            <img src="${imagePath}" alt="${image.caption}">
            <div class="caption">
                ${image.caption} 
                <span class="like-btn${likedClass}" data-id="${imageId}">${likeIcon}</span>
            </div>
        `;
        slidesContainer.appendChild(slideDiv);

        const thumbImg = document.createElement('img');
        thumbImg.className = 'thumb';
        thumbImg.src = imagePath;
        thumbImg.alt = `Thumb ${imageId}`;
        thumbImg.onclick = function() { currentSlide(imageId); };
        thumbContainer.appendChild(thumbImg);
    });

    // 2. កំណត់ Theme និង Events
    initializeTheme();
    const themeToggleBtn = document.getElementById('theme-toggle');
    if (themeToggleBtn) { themeToggleBtn.addEventListener('click', toggleTheme); }
    
    const allLikeButtons = document.querySelectorAll('.like-btn');
    allLikeButtons.forEach(button => {
        button.addEventListener('click', function(event) {
            event.stopPropagation(); 
            const imageId = button.dataset.id;
            toggleLike(button, imageId);
        });
    });

    // 3. ចាប់ផ្តើម Animation, Counter, និង Slideshow
    createHeartRain();
    updateCounter(); 
    setInterval(updateCounter, 1000);
    showSlides(slideIndex);
    
    
    // 4. SWIPE LOGIC (Touch and Mouse)
    const slideshow = document.getElementById('slideshow');
    let touchstartX = 0;
    let touchendX = 0;

    function checkDirection() {
        const swipeDistance = touchendX - touchstartX; 

        if (swipeDistance > 50) {
            plusSlides(-1); // Swipe Right = Previous
        }

        if (swipeDistance < -50) {
            plusSlides(1);  // Swipe Left = Next
        }
    }

    slideshow.addEventListener('touchstart', e => { touchstartX = e.changedTouches[0].screenX; }, false);
    slideshow.addEventListener('touchend', e => { touchendX = e.changedTouches[0].screenX; checkDirection(); }, false);
    slideshow.addEventListener('mousedown', e => { touchstartX = e.screenX; }, false);
    slideshow.addEventListener('mouseup', e => {
        if (Math.abs(e.screenX - touchstartX) < 50) return; 
        touchendX = e.screenX;
        checkDirection();
    }, false);

});