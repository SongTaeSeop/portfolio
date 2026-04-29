$(document).ready(function() {
    const visual_text_list = ['사용자의 Needs를 만족하는', '고객의 요구 사항을 들어주는', '모두를 위한'];
    const visual_text_delay = 1500;
    const visual_text_intervalType = 30;
    let visual_text_idx = 0;


    const visual_text = $('.visual .tit_box .visual_text')[0];
    visual_text.addEventListener('th.endType', function (e) {
        setTimeout(() => {
            visual_text_idx = (visual_text_idx + 1);
            TypeHangul.type('.visual .tit_box .visual_text', {text: visual_text_list[visual_text_idx % 3], intervalType: visual_text_intervalType});
        }, visual_text_delay); // 밀리초 (1초)
    });

    TypeHangul.type('.visual .tit_box .visual_text', {text: visual_text_list[visual_text_idx % 3], intervalType: visual_text_intervalType});


    /* scroll 버튼 */

    let window_height;    
   $('.visual .scroll').click(function() {
        window_height = $(window).innerHeight();
        console.log(window_height);
        $('html,body').stop().animate({
            scrollTop: window_height
        }, 600);
   });


    /*** 
    * .showcase color_list 버튼색
    ***/
    const showcase_color_list_btn = $('.showcase .showcase_item .color_list button');

    $.each(showcase_color_list_btn, function(_, el) {
        el.style.backgroundColor = el.dataset.clipboardText;
    });

    /***
     * 탭 클릭하면 아래로 스크롤
     ***/

    function scrollToElement(elementSelector, instance = 0) {
        const elements = document.querySelectorAll(elementSelector);
        if (elements.length > instance) {
            elements[instance].scrollIntoView({
                behavior: "smooth"
            });
        }
    }
    $('.showcase .local_nav ol li a').click(function(e) {
        e.preventDefault();
        scrollToElement($(this).attr('href'));
    });

    /*
    화면 스크롤에 따른 탭 강조 갱신
    */

    const sections = $('.showcase_item');
    let id;
    const showcase_bg = {
        'kahm': '#F4EDE3',
        'wholecoffee': '#DBCCB3',
        'cjb': '#F0E6FF'
    }

    const observer = new window.IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                console.log(entry);
                target = entry.target;
                id = $(target).attr('id');
                $('.showcase .local_nav ol li a[href="#' + id + '"]').parent().addClass('active');
                $('.showcase').css('background-color', showcase_bg[id]);
                $('.showcase .local_nav').css('background-color', showcase_bg[id]);
            }

            if (!entry.isIntersecting) {
                target = entry.target;
                id = $(target).attr('id');
                $('.showcase .local_nav ol li a[href="#' + id + '"]').parent().removeClass('active');
            }
        });
        }, {
            root: null,
            threshold: 0.4, // set offset 0.1 means trigger if atleast 10% of element in viewport
        });

    sections.each(function(idx, element) {
        observer.observe(element);
    });

    /*** 
     * 버튼 클릭하면 data-color 클립보드에 복사 
     ****/
    const showcase_clipboard = new ClipboardJS('.showcase .showcase_item .color_list button');

    /* top 버튼 */
    
   $('.thankyou .top').click(function() {
        $('html,body').stop().animate({
            scrollTop: 0
        }, 600);
   });

});