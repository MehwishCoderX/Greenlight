


import "./styles/style.css";
import { websiteData, expectationData, reviews } from "./constants.js";

$(document).ready(function() {

  // website cards
  function generateWebsiteCards() {
    let cardsHtml = websiteData.map(function(item) {
      return `
        <div class="swiper-slide">
          <div class="max-h-[358px]">
            <img src="${item.image}" alt="${item.title}" class="w-full h-auto" />
            <p class="text-[29px] font-bold">${item.title}</p>
            <p>${item.description}</p>
          </div>
        </div>
      `;
    }).join(''); 
    $('#websiteCards').html(cardsHtml);
  }

  //expectation cards
  function generateExpectationCards() {
    let cardsHtml = '';
    expectationData.forEach(function(item) {
      cardsHtml += `
        <div class="shadow-[0px_5px_15px_0px_rgba(0,0,0,0.6)] bg-[var(--primary)] p-6 rounded-lg">
          <div class="flex flex-col lg:flex-row gap-4">
            <img src="${item.img}" alt="${item.title}" class="w-[120px] h-[102px]" />
            <div>
             <p class="text-[29px] font-bold text-[var(--lightText)] mb-2">${item.title}</p>
              <p class="text-[var(--lightText)]">${item.description}</p>
            </div>
          </div>
         
         
        </div>
      `;
    });
    $('#expectationCards').html(cardsHtml);
  }

  // review cards
  function createReviewCard(rating, text,name) {
    let stars = '';
    for (let i = 0; i < 5; i++) {
      stars += `<span class="iconify text-[var(--secondary)] !w-8 !h-8" data-icon="material-symbols:star" data-inline="false"></span>`;
    }
    
    return `
      <div class="swiper-slide">
        <div class="w-full h-[402px] space-y-4 max-w-full p-8 bg-[var(--primary)] rounded-[16px]">
          <div class="flex gap-3 mb-3">
            ${stars}
          </div>
          <p class="text-[var(--lightText)]">${text}</p>
           <p class="text-[var(--lightText)]">${name}</p>

        </div>
      </div>
    `;
  }


  generateWebsiteCards();
  generateExpectationCards();

 
  reviews.forEach(review => {
    $('#reviews-container').append(createReviewCard(review.rating, review.text,review.name));
  });

 
  function toggleNavMenu() {
    $("#nav-links").toggleClass("hidden");
  }

  // Mobile navigation event handlers
  $("#hamburger-menu").click(function(e) {
    e.preventDefault();
    e.stopPropagation();
    toggleNavMenu();
  });


  $(".mobile-nav-link").click(function() {
    toggleNavMenu();
  });


  $(document).click(function(e) {
    if (!$(e.target).closest('#hamburger-menu, #nav-links').length) {
      $("#nav-links").addClass("hidden");
    }
  });

  //  Swiper
  const websiteSwiper = new Swiper('.websiteSwiper', {
    slidesPerView: 1,
    spaceBetween: 20,
    loop: true,
    breakpoints: {
      640: {
        slidesPerView: 2,
        spaceBetween: 20,
      },
      768: {
        slidesPerView: 3,
        spaceBetween: 30,
      },
      1024: {
        slidesPerView: 4,
        spaceBetween: 30,
      },
    },
    navigation: {
      nextEl: '.swiper-button-next-custom',
      prevEl: '.swiper-button-prev-custom',
    },
  });

  // Initialize Swiper for Reviews
  const reviewsSwiper = new Swiper('.reviewsSwiper', {
    slidesPerView: 1,
    spaceBetween: 20,
    loop: true,
    breakpoints: {
      768: {
        slidesPerView: 2,
        spaceBetween: 20,
      },
      1024: {
        slidesPerView: 2.5,
        spaceBetween: 30,
      },
    },
    navigation: {
      nextEl: '.swiper-button-next-reviews',
      prevEl: '.swiper-button-prev-reviews',
    },
  });


  $(window).resize(function() {
    websiteSwiper.update();
    reviewsSwiper.update();
  });

  // Smooth scrolling for anchor links
  $('a[href^="#"]').on('click', function(event) {
    var target = $(this.getAttribute('href'));
    if( target.length ) {
      event.preventDefault();
      $('html, body').stop().animate({
        scrollTop: target.offset().top - 100
      }, 1000);
    }
  });

});