$('#fullpage').fullpage({
    responsiveWidth: 1100,
    navigation: true, //좌우에 영역지정 메뉴 기본값 fales , 사용시 true
    navigationPosition: 'right',//기본 right 
    navigationTooltips: ['o’neul', 'Value', 'Menu', 'Room'],// 각 구역 별 이름을 직접 지정
    showActiveTooltip: true,
});


/* mgnb */
$(".btn_ham").click(function () {
    $(".mgnb_wrap").animate({ "right": "0" }, 300);
});
$(".mgnb_close").click(function () {
    $(".mgnb_wrap").animate({ "right": "-100%" }, 300);
});

/* menu */
const menu_s = new Swiper(".menu_s", {
    speed: 2000,
    autoplay: {
        delay: 2500,
    },
    slidesPerView: 1,
    spaceBetween: 20,
    breakpoints: {
        1200: {
            slidesPerView: 4,
        },
        900: {
            slidesPerView: 3,

        },
        700: {
            slidesPerView: 2,
        },
    },
});


/* room */
const room_list = new Swiper(".room_list", {
    speed: 2000,
    loop: true,
    autoplay: {
    },
    slidesPerView: 1,
    spaceBetween: 20,
    breakpoints: {
        1200: {
            slidesPerView: 3,
        },
        800: {
            slidesPerView: 2,
        },
        400: {
            slidesPerView: 1,
        },
    },
});

